import { existsSync, realpathSync, statSync, watch } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { compileNt } from '@webc.site/compile/nt.js'
import { i18nTransform } from '@webc.site/compile/transform.js'
import { pluginStylus } from '@rsbuild/plugin-stylus'
import { stylCheck } from './stylCheck.js'

const DEV_I18N_PREFIX = '/_i18n/',
  WATCH_DEBOUNCE_MS = 50,
  DEFAULT_FROM = 'zh',
  WS_PKG_ROOT = resolve(import.meta.dirname, '..', '..'),
  posNorm = (path_str) => path_str.replaceAll('\\', '/') || '.',
  // Canonicalize symlinked paths so resourcePath and cwd align (e.g. /var -> /private/var)
  realDir = (path_str) => {
    const abs = resolve(path_str)
    try {
      return realpathSync(abs)
    } catch {
      return abs
    }
  },
  isDir = (path_str) =>
    existsSync(path_str) && statSync(path_str).isDirectory(),
  // Walk upward from a JS file to locate the nearest component root containing i18n/<from_lang>/_.nt
  compDirFind = (file_path, cwd, from_lang) => {
    let cur = realDir(dirname(file_path))
    const root = realDir(cwd)
    for (;;) {
      if (existsSync(join(cur, 'i18n', from_lang, '_.nt'))) return cur
      if (cur === root || cur === dirname(cur)) return ''
      cur = dirname(cur)
    }
  },
  devLangLoad = async (comp_dir, comp_key, cwd, from_lang, target) => {
    const res = await compileNt({
      dir_li: [comp_dir],
      cwd,
      from_lang,
      target,
      mode: 'dev',
      include_demo: true
    })
    return {
      keys: res.manifest[comp_key]?.keys ?? {},
      asset_li: res.asset_li
    }
  },
  baseAlias = () => ({
    '@webc.site/web': join(WS_PKG_ROOT, 'web', 'src', 'dom.js'),
    '@webc.site/web/clip.js': join(WS_PKG_ROOT, 'web', 'src', 'clip.js'),
    '@webc.site/web/scroll.js': join(WS_PKG_ROOT, 'web', 'src', 'scroll.js'),
    '@webc.site/i18n': join(WS_PKG_ROOT, 'i18n', 'src', 'state.js'),
    '@webc.site/rx': join(WS_PKG_ROOT, 'rx', 'src', 'rx.js'),
    '@webc.site/lynx': join(WS_PKG_ROOT, 'lynx', 'src', 'papi.js'),
    '@webc.site/lynx/page.js': join(WS_PKG_ROOT, 'lynx', 'src', 'page.js'),
    '@webc.site/lynx/clip.js': join(WS_PKG_ROOT, 'lynx', 'src', 'clip.js'),
    '@webc.site/lynx/scroll.js': join(WS_PKG_ROOT, 'lynx', 'src', 'scroll.js'),
    '@webc.site/lynx/bridge.js': join(WS_PKG_ROOT, 'lynx', 'src', 'bridge.js'),
    '@lynx-js/lynx-runtime/mts': join(
      WS_PKG_ROOT,
      'lynx',
      'node_modules',
      '@lynx-js',
      'lynx-runtime',
      'dist',
      'mts.js'
    ),
    '@lynx-js/lynx-runtime/bts': join(
      WS_PKG_ROOT,
      'lynx',
      'node_modules',
      '@lynx-js',
      'lynx-runtime',
      'dist',
      'bts.js'
    )
  })

export const I18N_WATCH_PATH = '/_i18n_watch',
  pluginWebc = ({
    cwd = process.cwd(),
    from_lang = DEFAULT_FROM,
    is_prod = false,
    manifest = {}
  } = {}) => {
    const root_dir = realDir(cwd),
      sse_set = new Set(),
      watch_map = new Map(),
      timer_map = new Map(),
      broadcastDrop = (comp_key) => {
        const msg = 'data: ' + comp_key + '\n\n'
        sse_set.forEach((res) => {
          try {
            res.write(msg)
          } catch {
            sse_set.delete(res)
          }
        })
      },
      ensureWatch = (comp_key, i18n_dir) => {
        if (watch_map.has(comp_key)) return
        const watcher = watch(
          i18n_dir,
          { recursive: true },
          (_evt, filename) => {
            if (filename && !String(filename).endsWith('.nt')) return
            clearTimeout(timer_map.get(comp_key))
            timer_map.set(
              comp_key,
              setTimeout(() => broadcastDrop(comp_key), WATCH_DEBOUNCE_MS)
            )
          }
        )
        watch_map.set(comp_key, watcher)
      }

    return {
      name: 'webc:rsbuild',
      setup(api) {
        api.transform({ test: /\.styl$/ }, ({ code, resourcePath }) => {
          if (!resourcePath.includes('/node_modules/'))
            stylCheck(code, resourcePath)
          return code
        })

        api.transform(
          { test: /\.js$/ },
          async ({ code, resourcePath, environment }) => {
            if (resourcePath.includes('/node_modules/')) return code
            if (!code.includes('$i18n')) return code

            const comp_dir = compDirFind(resourcePath, root_dir, from_lang)
            if (!comp_dir) return code

            const comp_key = posNorm(relative(root_dir, comp_dir))
            if (is_prod && manifest[comp_key]) {
              const { id, keys } = manifest[comp_key],
                res = i18nTransform(
                  code,
                  resourcePath,
                  comp_key,
                  keys,
                  true,
                  id
                )
              return res.changed ? { code: res.code, map: res.map } : code
            }

            const target = environment.name === 'lynx' ? 'lynx' : 'web',
              { keys } = await devLangLoad(
                comp_dir,
                comp_key,
                root_dir,
                from_lang,
                target
              ),
              res = i18nTransform(code, resourcePath, comp_key, keys, false, 0)
            return res.changed ? { code: res.code, map: res.map } : code
          }
        )

        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use(async (req, res, next) => {
            const url_str = req.url || '',
              [pathname, query = ''] = url_str.split('?')

            if (pathname === I18N_WATCH_PATH) {
              res.writeHead(200, {
                'Content-Type': 'text/event-stream; charset=utf-8',
                'Cache-Control': 'no-cache',
                Connection: 'keep-alive'
              })
              res.write('retry: 1000\n\n')
              sse_set.add(res)
              req.on('close', () => sse_set.delete(res))
              return
            }

            if (!pathname.startsWith(DEV_I18N_PREFIX)) {
              next()
              return
            }
            const rel = pathname.slice(DEV_I18N_PREFIX.length)
            if (!rel.endsWith('.js')) {
              next()
              return
            }
            const body = rel.slice(0, -3),
              slash = body.lastIndexOf('/')
            if (slash <= 0) {
              next()
              return
            }
            const comp_key = body.slice(0, slash),
              lang = body.slice(slash + 1),
              comp_dir = resolve(root_dir, comp_key),
              i18n_dir = join(comp_dir, 'i18n'),
              target = query.includes('target=lynx') ? 'lynx' : 'web'

            if (!isDir(i18n_dir)) {
              res.statusCode = 404
              res.end('// i18n dir not found: ' + comp_key)
              return
            }
            ensureWatch(comp_key, i18n_dir)
            const { asset_li } = await devLangLoad(
                comp_dir,
                comp_key,
                root_dir,
                from_lang,
                target
              ),
              matched =
                asset_li.find((a) => a.lang === lang) ??
                asset_li.find((a) => a.lang === from_lang) ??
                asset_li[0]
            res.setHeader(
              'Content-Type',
              target === 'lynx'
                ? 'application/json; charset=utf-8'
                : 'application/javascript; charset=utf-8'
            )
            res.end(matched ? matched.code : 'export default []')
          })
        })

        api.onCloseDevServer(() => {
          for (const timer of timer_map.values()) clearTimeout(timer)
          timer_map.clear()
          for (const watcher of watch_map.values()) watcher.close()
          watch_map.clear()
          sse_set.clear()
        })
      }
    }
  },
  rsbuildConf = async ({
    cwd = process.cwd(),
    target = 'web',
    entry,
    html_template,
    out_dir = 'dist',
    dist_root = '',
    asset_prefix,
    clean_dist,
    from_lang = DEFAULT_FROM,
    is_prod = false,
    manifest = {},
    define = {},
    extra_plugins = [],
    extra_alias = {}
  }) => {
    const alias = { ...baseAlias(), ...extra_alias },
      plugins = [
        pluginStylus(),
        pluginWebc({ cwd, from_lang, is_prod, manifest }),
        ...extra_plugins
      ]

    if (target === 'lynx') {
      const { pluginLynx } = await import('@lynx-js/rsbuild-plugin')
      plugins.push(pluginLynx())
      return {
        root: cwd,
        plugins,
        environments: {
          lynx: {
            source: {
              entry,
              define,
              include: [
                /@lynx-js[\\/]lynx-runtime/,
                /@webc\.site[\\/]/,
                /@i18n\.site[\\/]/
              ]
            },
            resolve: {
              alias: {
                ...alias,
                '@webc.site/web': join(WS_PKG_ROOT, 'lynx', 'src', 'papi.js'),
                '@webc.site/web/clip.js': join(
                  WS_PKG_ROOT,
                  'lynx',
                  'src',
                  'clip.js'
                ),
                '@webc.site/web/scroll.js': join(
                  WS_PKG_ROOT,
                  'lynx',
                  'src',
                  'scroll.js'
                )
              }
            },
            performance: {
              chunkSplit: { strategy: 'all-in-one' }
            },
            output: {
              distPath: { root: resolve(cwd, out_dir, 'lynx') },
              cleanDistPath: is_prod
            }
          }
        }
      }
    }

    const web_out = {
      distPath: {
        root: dist_root ? resolve(cwd, dist_root) : resolve(cwd, out_dir, 'web')
      },
      cleanDistPath: clean_dist ?? is_prod
    }
    if (asset_prefix !== undefined) web_out.assetPrefix = asset_prefix

    return {
      root: cwd,
      plugins,
      environments: {
        web: {
          source: { entry, define },
          html: html_template ? { template: html_template } : undefined,
          resolve: { alias },
          output: web_out
        }
      }
    }
  }
