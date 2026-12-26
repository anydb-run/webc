import { existsSync, watch } from 'node:fs'
import { resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import read from '@1-/read'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { isPathIn } from '@webc.site/compile/fs.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { DEV_I18N_PREFIX, I18N_WATCH_PATH } from '@webc.site/rsbuild/const.js'
import { sseHub } from '@webc.site/rsbuild/sse.js'
import { catalogCodeGen } from './catalog.js'
import { confLoad } from './conf.js'
import {
  DEFAULT_CACHE_REL,
  DEFAULT_PKG_NAME,
  GEN_DIR_NAME,
  GEN_HEADER,
  MIME_MAP,
  SITE_RELOAD_PATH
} from './const.js'
import devPage from './devPage.js'
import { devEntryPrep, devMeta } from './entry.js'
import { siteGen } from './gen.js'
import publicSync, { faviconWatch } from './public.js'
import { historyRead } from './history.js'
import { pugAliasMap, pugSearchDirs } from './resolve.js'
import { isStr } from '@webc.site/compile/type.js'

// Start live SSG dev server serving both isomorphic HTML and /_d/ JSON endpoints
export default async ({
  cwd = process.cwd(),
  conf: conf_opt = '',
  site_dir = 'site',
  ui_dir = '',
  from_lang = '',
  cache_dir: cache_opt = '',
  port = 3000,
  host = '127.0.0.1'
} = {}) => {
  const loadConf = () =>
    confLoad({ cwd, conf: conf_opt, site_dir, ui_dir, from_lang })
  let conf = await loadConf(),
    resolveFirst
  const abs_cache = cache_opt
      ? resolve(conf.cwd, cache_opt)
      : resolve(conf.cwd, DEFAULT_CACHE_REL),
    first_ready = new Promise((ok) => {
      resolveFirst = ok
    }),
    watcher_li = [],
    hub = sseHub(),
    entry_asset_map = new Map(),
    appAssets = async () => {
      await first_ready
      return entry_asset_map.get('app')
    },
    history_map = await historyRead(conf.history_file),
    scan = async (reload_conf = false) => {
      const next = reload_conf ? await loadConf() : conf,
        result = await devPage(next, history_map, appAssets)
      conf = next
      await siteGen(conf, result[0])
      return result
    }
  let [route, serve] = await scan()
  await publicSync(conf, abs_cache)

  const [catalog_file, meta_file, data_driver, entry_map, pkg_ver] =
    await devEntryPrep(conf, route, abs_cache)
  let prev_catalog = await read(catalog_file),
    prev_meta = await read(meta_file)
  const plugin_site_dev = {
      name: 'webc:site-ssg-dev',
      setup: (api) => {
        api.onDevCompileDone(({ isFirstCompile, stats }) => {
          const ep_map = stats.toJson({ entrypoints: true }).entrypoints
          if (ep_map) {
            for (const [name, info] of Object.entries(ep_map)) {
              const js_li = [],
                css_li = []
              for (const asset of info.assets || []) {
                const rel = isStr(asset) ? asset : asset.name
                if (!rel) continue
                const url = rel.startsWith('/') ? rel : '/' + rel
                if (url.endsWith('.js')) js_li.push(url)
                else if (url.endsWith('.css')) css_li.push(url)
              }
              entry_asset_map.set(name, [js_li, css_li])
            }
          }
          if (resolveFirst) {
            resolveFirst()
            resolveFirst = null
          }
          if (!isFirstCompile && !stats.hasErrors()) hub.broadcast('assets')
        })

        const watchDir = (dir, is_ui = false) => {
            if (!existsSync(dir)) return
            let timer = null,
              pending_reload = false,
              pending_conf = false
            try {
              watcher_li.push(
                watch(dir, { recursive: true }, (_evt, fn) => {
                  const name = String(fn || '')
                  if (
                    name.includes('.cache') ||
                    name.includes('node_modules') ||
                    name.includes(GEN_DIR_NAME)
                  ) {
                    return
                  }
                  const ok = is_ui
                    ? name.endsWith('.md') ||
                      name.endsWith('.nt') ||
                      name.endsWith('.js') ||
                      name.endsWith('.styl')
                    : name.endsWith('.md') ||
                      name.endsWith('.pug') ||
                      name.endsWith('.nt') ||
                      name.endsWith('.js')
                  if (!ok) return
                  pending_reload ||= !name.endsWith('/_.nt')
                  pending_conf ||=
                    resolve(dir, name) === conf.conf_path ||
                    name.endsWith('/_.nt')
                  clearTimeout(timer)
                  timer = setTimeout(async () => {
                    const reload = pending_reload,
                      reload_conf = pending_conf
                    pending_reload = false
                    pending_conf = false
                    try {
                      ;[route, serve] = await scan(reload_conf)
                    } catch (err) {
                      console.error(err)
                      return
                    }
                    const { comp_li } = route,
                      next_meta = GEN_HEADER + '\n' + devMeta(conf, route)
                    if (next_meta !== prev_meta) {
                      prev_meta = next_meta
                      write(meta_file, next_meta)
                    }
                    if (is_ui) {
                      const next_cat =
                        GEN_HEADER +
                        '\n' +
                        catalogCodeGen(comp_li, DEFAULT_PKG_NAME, pkg_ver)
                      if (next_cat !== prev_catalog) {
                        prev_catalog = next_cat
                        write(catalog_file, next_cat)
                        return
                      }
                    }
                    if (reload) hub.broadcast('reload')
                  }, 60)
                })
              )
            } catch {}
          },
          extra_dir_set = new Set()

        for (const rule of conf.route_li) {
          if (!rule.src) continue
          const prefix = rule.src.split('{')[0].replace(/\/+$/, ''),
            dir = resolve(conf.site_dir, prefix || '.')
          if (
            existsSync(dir) &&
            !isPathIn(conf.site_dir, dir) &&
            !isPathIn(conf.ui_root, dir)
          ) {
            extra_dir_set.add(dir)
          }
        }
        watcher_li.push(
          faviconWatch(conf, abs_cache, () => hub.broadcast('reload'))
        )
        watchDir(conf.site_dir, false)
        watchDir(conf.ui_root, true)
        watchDir(conf.ext_root, true)
        for (const dir of extra_dir_set) watchDir(dir, false)

        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use(async (req, res, next) => {
            const raw_url = req.url || '/',
              [raw_path] = raw_url.split('?'),
              pathname = decodeURIComponent(raw_path)

            // Rsbuild's static file server leaves ICO content types empty.
            if (pathname.endsWith('.ico'))
              res.setHeader('Content-Type', MIME_MAP['.ico'])
            if (pathname === SITE_RELOAD_PATH) return hub.serve(req, res)

            if (
              pathname.startsWith('/static/') ||
              pathname.startsWith(DEV_I18N_PREFIX) ||
              pathname === I18N_WATCH_PATH ||
              pathname.includes('hot-update')
            ) {
              return next()
            }

            return serve(pathname, res, next)
          })
        })

        api.onCloseDevServer?.(() => {
          for (const w of watcher_li) w.close()
          hub.close()
        })
      }
    },
    web_conf = rsbuildConf({
      cwd: conf.cwd,
      entry: entry_map,
      from_lang: conf.from,
      is_prod: false,
      asset_prefix: '/',
      disable_html: true,
      pug_dirs: pugSearchDirs(conf.pug_dir),
      // Share one event stream per tab so hot updates leave room for HTTP requests.
      onI18n: (key) => hub.broadcast('i18n:' + key),
      extra_plugins: [plugin_site_dev],
      extra_alias: {
        '@webc.site/site': import.meta.dirname,
        '@webc.site/ui': conf.webc_ui_root,
        ...pugAliasMap(conf.pug_dir),
        '@webc.site/catalog': catalog_file,
        '@webc.site/meta': meta_file,
        '@webc.site/data': data_driver
      }
    })
  web_conf.dev = { hmr: false, liveReload: false }
  web_conf.server = {
    port,
    host,
    printUrls: false,
    publicDir: { name: conf.public_dir }
  }

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web = await web_rsbuild.startDevServer(),
    url = web.urls[0] ?? 'http://' + host + ':' + web.port + '/'
  GREEN(url)
  return { web, url, conf }
}
