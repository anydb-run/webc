import { createReadStream, existsSync, statSync, watch } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import { createRsbuild } from '@rsbuild/core'
import { rsbuildConf } from '@webc.site/rsbuild'
import { sseHub } from '@webc.site/rsbuild/sse.js'
import { docRead, lsBuild } from './catalog.js'
import { confLoad } from './conf.js'
import { MIME_MAP, SITE_RELOAD_PATH } from './const.js'
import { siteEntriesPrep } from './entry.js'
import { faviconSync } from './favicon.js'
import { historyRead } from './history.js'
import { notFoundHtml, redirectHtml } from './redirect.js'
import { siteRenderer } from './render.js'
import { routeScan } from './route.js'
import { rssBuild, rssPathOf } from './rss.js'
import { robotsEnsure, sitemapBuild } from './sitemap.js'
import { hrefOf, outNorm } from './url.js'

const RELOAD_SCRIPT =
    '<script>(() => { if (typeof EventSource !== "function") return; new EventSource("' +
    SITE_RELOAD_PATH +
    '").onmessage = () => location.reload() })()</script>',
  safeSeg = (seg) =>
    Boolean(seg) &&
    !seg.includes('..') &&
    !seg.includes('/') &&
    !seg.includes('\\'),
  resolveMathFont = (ui_root) => {
    const local = join(ui_root, 'math', 'font', 'math.woff2')
    if (existsSync(local)) return local
    const builtin = resolve(
      import.meta.dirname,
      '../../../ui/math/font/math.woff2'
    )
    return existsSync(builtin) ? builtin : ''
  },
  parseDevHtmlRoute = (pathname, lang_set, page_li) => {
    const clean = pathname.split('?')[0],
      seg_li = clean.split('/').filter(Boolean),
      page_by_out = new Map(page_li.map((p) => [p.out, p]))

    // 1. Localized routes: /<lang>/...
    if (seg_li.length >= 1 && lang_set.has(seg_li[0])) {
      const lang = seg_li[0],
        rest = seg_li.slice(1).join('/'),
        cand_out_li =
          rest === '' ? ['index'] : [outNorm(rest), outNorm(rest) + '/index']
      for (const cand of cand_out_li) {
        const page = page_by_out.get(cand)
        if (page) return { lang, page }
      }
      return { lang, page: null }
    }

    // 2. Stub redirect routes: / or /doc/dev(.html) or /ui/
    const stub_out = outNorm(clean),
      stub_cand_li =
        clean === '/' || clean === '/index.html'
          ? ['index']
          : [stub_out, stub_out + '/index']
    for (const cand of stub_cand_li) {
      const page = page_by_out.get(cand)
      if (page) return { lang: '', page }
    }
    return null
  }

// Start live SSG + Rsbuild Islands dev server for a site.nt site
export default async ({
  cwd = process.cwd(),
  conf: conf_opt = '',
  site_dir = 'site',
  ui_dir = '',
  from_lang = '',
  ext = undefined,
  cache_dir: cache_opt = '',
  port = 3000,
  host = '127.0.0.1'
} = {}) => {
  const conf = await confLoad({
    cwd,
    conf: conf_opt,
    site_dir,
    ui_dir,
    from_lang,
    ext: ext === undefined ? '' : ext
  })

  await faviconSync(conf)
  robotsEnsure(conf.public_dir, conf.url)

  const abs_cache = cache_opt
      ? resolve(conf.cwd, cache_opt)
      : resolve(conf.cwd, '.cache', 'webc-site'),
    scanInit = () => routeScan(conf)

  let { lang_li, comp_li, page_li } = scanInit(),
    history_map = await historyRead(conf.history_file)

  const renderer = await siteRenderer(conf),
    { catalog_file, entry_map } = await siteEntriesPrep({
      conf,
      lang_li,
      cache_dir: abs_cache,
      dev_watch: true
    }),
    hub = sseHub(),
    entry_assets = new Map(),
    watcher_li = [],
    assetByEntry = (name) =>
      entry_assets.get(name) || {
        js_li: ['/static/js/' + name + '.js'],
        css_li: []
      }

  const plugin_site_dev = {
    name: 'webc:site-ssg-dev',
    setup: (api) => {
      api.onDevCompileDone(({ isFirstCompile, stats }) => {
        const ep_map = stats?.toJson?.({ entrypoints: true })?.entrypoints
        if (ep_map) {
          for (const [name, info] of Object.entries(ep_map)) {
            const js_li = [],
              css_li = []
            for (const asset of info.assets || []) {
              const rel = typeof asset === 'string' ? asset : asset?.name
              if (!rel) continue
              const url = rel.startsWith('/') ? rel : '/' + rel
              if (url.endsWith('.js')) js_li.push(url)
              else if (url.endsWith('.css')) css_li.push(url)
            }
            entry_assets.set(name, { js_li, css_li })
          }
        }
        if (!isFirstCompile && !stats?.hasErrors?.()) hub.broadcast('reload')
      })

      const watchDir = (dir) => {
        if (!existsSync(dir)) return
        let timer = null
        try {
          watcher_li.push(
            watch(dir, { recursive: true }, (_evt, fn) => {
              const name = String(fn || '')
              if (
                !name.endsWith('.md') &&
                !name.endsWith('.pug') &&
                !name.endsWith('.nt')
              ) {
                return
              }
              clearTimeout(timer)
              timer = setTimeout(() => {
                renderer.clearCache()
                ;({ lang_li, comp_li, page_li } = scanInit())
                hub.broadcast('reload')
              }, 60)
            })
          )
        } catch {}
      }
      watchDir(conf.site_dir)
      watchDir(conf.ui_root)

      api.onBeforeStartDevServer(({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const raw_url = req.url || '/',
            [raw_path] = raw_url.split('?'),
            pathname = decodeURIComponent(raw_path)

          if (pathname === SITE_RELOAD_PATH) return hub.serve(req, res)

          if (
            pathname.startsWith('/static/') ||
            pathname.startsWith('/_i18n/') ||
            pathname === '/_i18n_watch' ||
            pathname.includes('hot-update')
          ) {
            return next()
          }

          // Serve /font/math.woff2 on-demand directly from ui/math/font/math.woff2
          if (pathname === '/font/math.woff2') {
            const fp = resolveMathFont(conf.ui_root)
            if (!fp) {
              res.statusCode = 404
              res.end()
              return
            }
            res.setHeader('Content-Type', MIME_MAP['.woff2'])
            createReadStream(fp).pipe(res)
            return
          }

          // Serve static files from site/public/ (excluding .favicon.hash)
          const pub_rel = pathname.replace(/^\/+/, '')
          if (pub_rel && pub_rel !== '.favicon.hash') {
            const pub_file = resolve(conf.public_dir, pub_rel)
            if (
              pub_file.startsWith(conf.public_dir + '/') &&
              existsSync(pub_file) &&
              !statSync(pub_file).isDirectory()
            ) {
              res.setHeader(
                'Content-Type',
                MIME_MAP[extname(pub_file)] ?? 'application/octet-stream'
              )
              createReadStream(pub_file).pipe(res)
              return
            }
          }

          // Legacy/Search helper APIs: /ls/<lang>.json & /doc/<Comp>/<lang>.md
          if (pathname.startsWith('/ls/') && pathname.endsWith('.json')) {
            const lang = pathname.slice(4, -5)
            if (!safeSeg(lang)) {
              res.statusCode = 400
              res.end('[]')
              return
            }
            const list = await lsBuild(conf.ui_root, lang, conf.from)
            res.setHeader('Content-Type', MIME_MAP['.json'])
            res.end(JSON.stringify(list))
            return
          }

          if (pathname.startsWith('/doc/') && pathname.endsWith('.md')) {
            const body = pathname.slice(5, -3),
              slash = body.lastIndexOf('/')
            if (slash > 0) {
              const comp = body.slice(0, slash),
                lang = body.slice(slash + 1)
              if (safeSeg(comp) && safeSeg(lang)) {
                const md = await docRead(
                  join(conf.ui_root, comp),
                  lang,
                  conf.from
                )
                if (md) {
                  res.setHeader('Content-Type', MIME_MAP['.md'])
                  res.end(md)
                  return
                }
              }
            }
          }

          // Sitemap XML
          if (pathname === '/sitemap.xml') {
            res.setHeader('Content-Type', MIME_MAP['.xml'])
            res.end(sitemapBuild({ conf, lang_li, page_li, history_map }))
            return
          }

          // Per-language RSS feeds: /<lang>/rss.xml or /<lang>/<channel>/rss.xml
          if (pathname.endsWith('/rss.xml')) {
            const seg_li = pathname.split('/').filter(Boolean)
            if (
              seg_li.length >= 2 &&
              lang_li.includes(seg_li[0]) &&
              seg_li.length <= 3
            ) {
              const lang = seg_li[0],
                channel = seg_li.length === 3 ? seg_li[1] : 'true',
                rss_pages = page_li.filter((p) => p.rss === channel)
              if (rss_pages.length > 0) {
                const ls_li = await lsBuild(conf.ui_root, lang, conf.from),
                  items = []
                for (const p of rss_pages) {
                  const r = await renderer.renderPage({
                    page: p,
                    lang,
                    lang_li,
                    comp_li,
                    page_li,
                    history_map,
                    assets: { js_li: [], css_li: [] },
                    ls_li
                  })
                  items.push({
                    out: p.out,
                    title: r.md_title || r.title,
                    href: hrefOf(lang, p.out, conf.ext),
                    html: r.body_html,
                    created: history_map.get(p.out)?.created || ''
                  })
                }
                res.setHeader('Content-Type', MIME_MAP['.xml'])
                res.end(rssBuild({ conf, lang, channel, item_li: items }))
                return
              }
            }
          }

          // Localized or redirect-stub HTML routes
          const lang_set = new Set(lang_li),
            matched = parseDevHtmlRoute(pathname, lang_set, page_li)

          if (matched?.page) {
            if (!matched.lang) {
              res.setHeader('Content-Type', MIME_MAP['.html'])
              res.end(redirectHtml({ conf, lang_li, out: matched.page.out }))
              return
            }
            const ls_li = await lsBuild(conf.ui_root, matched.lang, conf.from),
              rendered = await renderer.renderPage({
                page: matched.page,
                lang: matched.lang,
                lang_li,
                comp_li,
                page_li,
                history_map,
                assets: assetByEntry(matched.page.js),
                ls_li,
                dev_reload: RELOAD_SCRIPT
              })
            res.setHeader('Content-Type', MIME_MAP['.html'])
            res.end(rendered.html)
            return
          }

          if (matched && matched.lang && !matched.page) {
            res.statusCode = 404
            res.setHeader('Content-Type', MIME_MAP['.html'])
            res.end(notFoundHtml({ conf }))
            return
          }

          next()
        })
      })

      api.onCloseDevServer?.(() => {
        for (const w of watcher_li) w.close()
        hub.close()
      })
    }
  }

  const web_conf = await rsbuildConf({
    cwd: conf.cwd,
    target: 'web',
    entry: entry_map,
    from_lang: conf.from,
    is_prod: false,
    asset_prefix: '/',
    disable_html: true,
    extra_plugins: [plugin_site_dev],
    extra_alias: { '@webc.site/catalog': catalog_file }
  })
  web_conf.dev = { hmr: false, liveReload: false }
  web_conf.server = { port, host, printUrls: false }

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web = await web_rsbuild.startDevServer(),
    url = web.urls[0] ?? 'http://' + host + ':' + web.port + '/'
  GREEN(url)
  return { web, url, conf }
}
