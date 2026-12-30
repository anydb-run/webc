import { existsSync, realpathSync, watch } from 'node:fs'
import { resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import { createRsbuild } from '@rsbuild/core'
import { isPathIn } from '@webc.site/compile/fs.js'
import { devServer, rsbuildConf } from '@webc.site/rsbuild'
import { DEV_I18N_PREFIX, I18N_WATCH_PATH } from '@webc.site/rsbuild/const.js'
import { sseHub } from '@webc.site/rsbuild/sse.js'
import { entryFiles } from './browser.js'
import { confLoad } from './conf.js'
import {
  DEFAULT_CACHE_REL,
  GEN_DIR_NAME,
  MIME_MAP,
  SITE_RELOAD_PATH
} from './const.js'
import devPage from './devPage.js'
import { devEntryPrep } from './entry.js'
import { siteGen } from './gen.js'
import publicSync, { faviconWatch } from './public.js'
import { historyLoad } from './history.js'
import devProxyCreate from './proxy.js'

// Start live SSG dev server serving both isomorphic HTML and /_d/ JSON endpoints
export default async ({
  cwd = process.cwd(),
  conf: conf_opt = '',
  site_dir = 'site',
  ui_dir = '',
  from_lang = '',
  cache_dir: cache_opt = '',
  proxy: proxy_opt = '',
  port = 3000,
  host = '127.0.0.1'
} = {}) => {
  const proxy_fn = devProxyCreate(
      proxy_opt || process.env.WEBC_API_PROXY || ''
    ),
    loadConf = () =>
      confLoad({ cwd, conf: conf_opt, site_dir, ui_dir, from_lang })
  let conf = await loadConf(),
    assets
  const abs_cache = resolve(conf.cwd, cache_opt || DEFAULT_CACHE_REL),
    { promise: first_ready, resolve: ready } = Promise.withResolvers(),
    watcher_li = [],
    hub = sseHub(),
    appAssets = async () => {
      await first_ready
      return assets
    },
    [history_map] = await historyLoad(conf.history_file),
    scan = async (reload_conf = false) => {
      const next = reload_conf ? await loadConf() : conf,
        result = await devPage(next, history_map, appAssets)
      await siteGen(next, result[0])
      conf = next
      return result
    }
  let [route, serve] = await scan()
  await publicSync(conf, abs_cache)

  const [entry, refresh] = await devEntryPrep(conf, route, abs_cache),
    plugin_site_dev = {
      name: 'webc:site-ssg-dev',
      setup: (api) => {
        api.onDevCompileDone(({ isFirstCompile, stats }) => {
          assets = entryFiles(stats.compilation, '/')
          ready()
          if (!isFirstCompile && !stats.hasErrors()) hub.broadcast('assets')
        })

        const watchDir = (dir, is_ui = false) => {
            if (!existsSync(dir)) return
            let timer = null,
              pending_reload = false,
              pending_conf = false,
              watch_dir = dir
            try {
              watch_dir = realpathSync(dir)
            } catch {}
            watcher_li.push(
              watch(watch_dir, { recursive: true }, (_evt, fn) => {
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
                  if (!refresh(conf, route, is_ui) && reload)
                    hub.broadcast('reload')
                }, 60)
              })
            )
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
              proxy_fn &&
              ((req.method !== 'GET' && req.method !== 'HEAD') ||
                pathname === '/health' ||
                pathname.startsWith('/img/') ||
                pathname.startsWith('/api/'))
            )
              return proxy_fn(req, res)

            if (
              pathname.startsWith('/static/') ||
              pathname.startsWith(DEV_I18N_PREFIX) ||
              pathname === I18N_WATCH_PATH ||
              pathname.includes('hot-update')
            ) {
              return next()
            }

            return serve(
              pathname,
              res,
              proxy_fn ? () => proxy_fn(req, res) : next
            )
          })
        })

        api.onCloseDevServer?.(() => {
          for (const w of watcher_li) w.close()
          hub.close()
        })
      }
    },
    web_conf = rsbuildConf({
      ...entry,
      asset_prefix: '/',
      // Share one event stream per tab so hot updates leave room for HTTP requests.
      onI18n: (key) => hub.broadcast('i18n:' + key),
      extra_plugins: [plugin_site_dev]
    })
  web_conf.dev = { hmr: false, liveReload: false }
  web_conf.server = devServer(conf.cwd, port, host)

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web = await web_rsbuild.startDevServer(),
    url = web.urls[0] ?? 'http://' + host + ':' + web.port + '/'
  GREEN(url)
  return { web, url, conf }
}
