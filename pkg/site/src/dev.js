import { resolve } from 'node:path'
import { rsbuildConf } from '@webc.site/rsbuild'
import { DEV_I18N_PREFIX } from '@webc.site/rsbuild/const.js'
import { sseHub } from '@webc.site/rsbuild/sse.js'
import { entryFiles } from './browser.js'
import { confLoad } from './conf.js'
import { DEFAULT_CACHE_REL, MIME_MAP, SITE_RELOAD_PATH } from './const.js'
import devPage from './devPage.js'
import devReload from './devReload.js'
import devStart from './devServer.js'
import devWatch from './devWatch.js'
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
    assets,
    favicon
  const abs_cache = resolve(conf.cwd, cache_opt || DEFAULT_CACHE_REL),
    { promise: first_ready, resolve: ready } = Promise.withResolvers(),
    hub = sseHub(),
    appAssets = async () => {
      await first_ready
      return assets
    },
    [history_map] = await historyLoad(conf.history_file),
    scan = async (reload_conf = false) => {
      const next = reload_conf ? await loadConf() : conf,
        [routes, handler] = await devPage(next, history_map, appAssets)
      await siteGen(next, routes)
      return [next, routes, handler]
    },
    [, route, initial_serve] = await scan()
  let serve = initial_serve
  await publicSync(conf, abs_cache)

  const [entry, refresh] = await devEntryPrep(conf, route, abs_cache),
    [schedule, stop] = devReload(
      scan,
      ([next, routes, handler], ui_changed, reload) => {
        if (next !== conf) syncWatch(next)
        const changed = refresh(next, routes, ui_changed)
        conf = next
        serve = handler
        if (!changed && reload) hub.broadcast('reload')
      }
    ),
    [syncWatch, closeWatch] = devWatch(schedule),
    close = () => {
      stop()
      closeWatch()
      favicon?.close()
      hub.close()
    },
    plugin_site_dev = {
      name: 'webc:site-ssg-dev',
      setup: (api) => {
        api.onDevCompileDone(({ isFirstCompile, stats }) => {
          assets = entryFiles(stats.compilation, '/')
          ready()
          if (!isFirstCompile && !stats.hasErrors()) hub.broadcast('assets')
        })

        api.onCloseDevServer(close)
        api.onBeforeStartDevServer(({ server }) => {
          syncWatch(conf)
          favicon = faviconWatch(conf, abs_cache, () => hub.broadcast('reload'))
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
  try {
    return { ...(await devStart(web_conf, conf.cwd, port, host)), conf }
  } catch (err) {
    close()
    throw err
  }
}
