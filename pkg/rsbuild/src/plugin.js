import { existsSync, watch } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { MODE_DEV } from '@webc.site/compile/const.js'
import { isDir, posNorm, realDir } from '@webc.site/compile/fs.js'
import { compileNt } from '@webc.site/compile/nt.js'
import {
  i18nTransform,
  i18nTransformComp
} from '@webc.site/compile/transform.js'
import { domCompile } from '@webc.site/pugc/dom.js'
import { pluginStylus } from '@rsbuild/plugin-stylus'
import { runtimeMapBuild } from './boot.js'
import { sseHub } from './sse.js'
import { stylCheck } from './stylCheck.js'

const WATCH_DEBOUNCE_MS = 50,
  DEFAULT_FROM = 'zh',
  JS_MIME = 'application/javascript; charset=utf-8',
  I18N_IMPORT_RE =
    /import\s*\{[^}]*\b\$i18n\b[^}]*\}\s*from\s*['"]@webc\.site\/i18n['"]/,
  // Parse dev i18n request path into component key and language
  devI18nReqParse = (pathname) => {
    if (!pathname.startsWith(DEV_I18N_PREFIX) || !pathname.endsWith('.js')) {
      return null
    }
    const body = pathname.slice(DEV_I18N_PREFIX.length, -3),
      slash = body.lastIndexOf('/')
    if (slash <= 0) return null
    return {
      comp_key: body.slice(0, slash),
      lang: body.slice(slash + 1)
    }
  },
  // Transform $i18n calls inside JS source for prod, demo, or dev builds
  jsTransform = async ({
    code,
    resourcePath,
    root_dir,
    from_lang,
    is_prod,
    manifest,
    demo_manifest
  }) => {
    if (resourcePath.includes('/node_modules/') || !code.includes('$i18n')) {
      return code
    }
    const comp_dir = compDirFind(resourcePath, root_dir, from_lang)
    if (!comp_dir) {
      if (I18N_IMPORT_RE.test(code)) {
        throw new Error(
          'Missing i18n/' + from_lang + '/_.nt for ' + resourcePath
        )
      }
      return code
    }

    const comp_key = posNorm(relative(root_dir, comp_dir))
    if (is_prod) {
      if (manifest[comp_key]) {
        const { id, keys } = manifest[comp_key],
          res = i18nTransform(code, resourcePath, comp_key, keys, true, id)
        return res.changed ? { code: res.code, map: res.map } : code
      }
      if (demo_manifest[comp_key]) {
        const { keys, lang_li, base_rel } = demo_manifest[comp_key],
          res = i18nTransformComp(
            code,
            resourcePath,
            keys,
            from_lang,
            lang_li,
            base_rel
          )
        return res.changed ? { code: res.code, map: res.map } : code
      }
      if (I18N_IMPORT_RE.test(code)) {
        throw new Error(
          'Missing prod i18n manifest entry for ' +
            comp_key +
            ' (' +
            resourcePath +
            ')'
        )
      }
      return code
    }

    const { keys } = await devLangLoad(comp_dir, comp_key, root_dir, from_lang),
      res = i18nTransform(code, resourcePath, comp_key, keys, false, 0)
    return res.changed ? { code: res.code, map: res.map } : code
  }

export const DEV_I18N_PREFIX = '/_i18n/',
  I18N_WATCH_PATH = '/_i18n_watch',
  // Walk upward from a JS file to locate the nearest component root containing i18n/<from_lang>/_.nt
  compDirFind = (file_path, cwd, from_lang) => {
    let cur = realDir(dirname(file_path))
    const root = realDir(cwd)
    for (;;) {
      if (existsSync(join(cur, 'i18n', from_lang, '_.nt'))) return cur
      if (basename(cur) === 'demo' || cur === root || cur === dirname(cur)) {
        return ''
      }
      cur = dirname(cur)
    }
  },
  // Load single component or demo dev i18n bundle without leaking across boundaries
  devLangLoad = async (comp_dir, comp_key, cwd, from_lang) => {
    const is_demo = comp_key.endsWith('/demo') || comp_key === 'demo',
      res = await compileNt({
        dir_li: [comp_dir],
        cwd,
        from_lang,
        mode: MODE_DEV,
        include_demo: is_demo
      })
    return {
      keys: res.manifest[comp_key]?.keys ?? {},
      asset_li: res.asset_li.filter((a) => a.comp_key === comp_key)
    }
  },
  pluginWebc = ({
    cwd = process.cwd(),
    from_lang = DEFAULT_FROM,
    is_prod = false,
    manifest = {},
    demo_manifest = {}
  } = {}) => {
    const root_dir = realDir(cwd),
      hub = sseHub(),
      watch_map = new Map(),
      timer_map = new Map(),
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
              setTimeout(() => hub.broadcast(comp_key), WATCH_DEBOUNCE_MS)
            )
          }
        )
        watch_map.set(comp_key, watcher)
      }

    return {
      name: 'webc:rsbuild',
      setup: (api) => {
        api.transform({ test: /\.styl$/ }, ({ code, resourcePath }) => {
          if (!resourcePath.includes('/node_modules/')) {
            stylCheck(code, resourcePath)
          }
          return code
        })

        // Compile .pug templates at build time into pure browser DOM patch ESM modules
        api.transform({ test: /\.pug$/ }, ({ code, resourcePath }) =>
          domCompile(code, resourcePath, dirname(resourcePath))
        )

        api.transform({ test: /\.js$/ }, ({ code, resourcePath }) =>
          jsTransform({
            code,
            resourcePath,
            root_dir,
            from_lang,
            is_prod,
            manifest,
            demo_manifest
          })
        )

        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use(async (req, res, next) => {
            const [pathname] = (req.url || '').split('?')
            if (pathname === I18N_WATCH_PATH) return hub.serve(req, res)

            const parsed = devI18nReqParse(pathname)
            if (!parsed) return next()

            const { comp_key, lang } = parsed,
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
                from_lang
              ),
              matched =
                asset_li.find((a) => a.lang === lang) ??
                asset_li.find((a) => a.lang === from_lang) ??
                asset_li[0]
            res.setHeader('Content-Type', JS_MIME)
            res.end(matched ? matched.code : 'export default []')
          })
        })

        api.onCloseDevServer(() => {
          for (const timer of timer_map.values()) clearTimeout(timer)
          timer_map.clear()
          for (const watcher of watch_map.values()) watcher.close()
          watch_map.clear()
          hub.close()
        })
      }
    }
  },
  rsbuildConf = ({
    cwd = process.cwd(),
    entry,
    html_template,
    out_dir = 'dist',
    asset_prefix,
    clean_dist,
    flat_hash = false,
    flat_ext_li = null,
    from_lang = DEFAULT_FROM,
    is_prod = false,
    manifest = {},
    demo_manifest = {},
    define = {},
    disable_html = false,
    emit_manifest = false,
    extra_plugins = [],
    extra_alias = {}
  }) => {
    const { alias: rt_alias } = runtimeMapBuild(),
      alias = {
        ...rt_alias,
        ...extra_alias
      },
      [js_ext, css_ext, font_ext, svg_ext, img_ext] = flat_ext_li || [
        '.js',
        '.css',
        '.woff2',
        '.svg',
        '.png'
      ],
      output = {
        distPath: flat_hash
          ? {
              root: resolve(cwd, out_dir),
              js: '',
              jsAsync: '',
              css: '',
              cssAsync: '',
              font: '',
              image: '',
              media: '',
              svg: ''
            }
          : {
              root: resolve(cwd, out_dir)
            },
        ...(flat_hash && {
          filename: {
            js: '[contenthash:12]' + js_ext,
            css: '[contenthash:12]' + css_ext,
            font: '[contenthash:12]' + font_ext,
            svg: '[contenthash:12]' + svg_ext,
            image: '[contenthash:12]' + img_ext
          },
          legalComments: 'none'
        }),
        cleanDistPath: clean_dist ?? is_prod,
        ...(emit_manifest && { manifest: true }),
        ...(asset_prefix !== undefined && { assetPrefix: asset_prefix })
      },
      environment = {
        source: { entry, define },
        resolve: { alias },
        output
      }

    if (disable_html) environment.tools = { htmlPlugin: false }
    else if (html_template) environment.html = { template: html_template }

    return {
      root: cwd,
      plugins: [
        pluginStylus(),
        pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest }),
        ...extra_plugins
      ],
      environments: { web: environment }
    }
  }
