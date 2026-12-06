import { existsSync, watch } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { isDir, posNorm, realDir } from '@webc.site/compile/fs.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { i18nTransform } from '@webc.site/compile/transform.js'
import { pluginStylus } from '@rsbuild/plugin-stylus'
import { stylCheck } from './stylCheck.js'

const ERR_TARGET = 12,
  DEV_I18N_PREFIX = '/_i18n/',
  WATCH_DEBOUNCE_MS = 50,
  DEFAULT_FROM = 'zh',
  WS_PKG_ROOT = resolve(import.meta.dirname, '..', '..'),
  CONTENT_TYPE = {
    lynx: 'application/json; charset=utf-8',
    web: 'application/javascript; charset=utf-8'
  },
  TARGET_LOAD = {
    web: () => import('./target/web.js'),
    lynx: () => import('./target/lynx.js')
  },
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
  // Parse dev i18n request path into component key, language, and target
  devI18nReqParse = (pathname, query) => {
    if (!pathname.startsWith(DEV_I18N_PREFIX) || !pathname.endsWith('.js'))
      return null
    const body = pathname.slice(DEV_I18N_PREFIX.length, -3),
      slash = body.lastIndexOf('/')
    if (slash <= 0) return null
    return {
      comp_key: body.slice(0, slash),
      lang: body.slice(slash + 1),
      target: query.includes('target=lynx') ? 'lynx' : 'web'
    }
  }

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
      },
      serveSse = (req, res) => {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive'
        })
        res.write('retry: 1000\n\n')
        sse_set.add(res)
        req.on('close', () => sse_set.delete(res))
      }

    return {
      name: 'webc:rsbuild',
      setup: (api) => {
        api.transform({ test: /\.styl$/ }, ({ code, resourcePath }) => {
          if (!resourcePath.includes('/node_modules/'))
            stylCheck(code, resourcePath)
          return code
        })

        api.transform(
          { test: /\.js$/ },
          async ({ code, resourcePath, environment }) => {
            if (
              resourcePath.includes('/node_modules/') ||
              !code.includes('$i18n')
            )
              return code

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
            const [pathname, query = ''] = (req.url || '').split('?')
            if (pathname === I18N_WATCH_PATH) return serveSse(req, res)

            const parsed = devI18nReqParse(pathname, query)
            if (!parsed) return next()

            const { comp_key, lang, target } = parsed,
              comp_dir = resolve(root_dir, comp_key),
              i18n_dir = join(comp_dir, 'i18n')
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
            res.setHeader('Content-Type', CONTENT_TYPE[target])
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
    const load = TARGET_LOAD[target]
    if (!load) throw [ERR_TARGET, 'unsupported target: ' + target]

    const { default: buildTarget } = await load(),
      alias = {
        '@webc.site/i18n': join(WS_PKG_ROOT, 'i18n', 'src', 'state.js'),
        ...extra_alias
      },
      { plugins: target_plugins, environment } = await buildTarget({
        cwd,
        entry,
        define,
        html_template,
        out_dir,
        dist_root,
        asset_prefix,
        clean_dist,
        is_prod,
        ws_pkg_root: WS_PKG_ROOT,
        alias
      })

    return {
      root: cwd,
      plugins: [
        pluginStylus(),
        pluginWebc({ cwd, from_lang, is_prod, manifest }),
        ...extra_plugins,
        ...target_plugins
      ],
      environments: { [target]: environment }
    }
  }
