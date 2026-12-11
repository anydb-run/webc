import { createReadStream, existsSync, statSync, watch } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import read from '@1-/read'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { isPathIn } from '@webc.site/compile/fs.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { DEV_I18N_PREFIX, I18N_WATCH_PATH } from '@webc.site/rsbuild/plugin.js'
import { sseHub } from '@webc.site/rsbuild/sse.js'
import { catalogCodeGen, lsBuild } from './catalog.js'
import { confLoad } from './conf.js'
import {
  DEFAULT_CACHE_REL,
  DEFAULT_PKG_NAME,
  DEV_DATA_PREFIX,
  MATH_FONT_REL,
  MIME_MAP,
  SITE_RELOAD_PATH
} from './const.js'
import { devEntryPrep } from './entry.js'
import { faviconSync } from './favicon.js'
import { historyRead } from './history.js'
import { metaCodeGen } from './meta.js'
import { notFoundHtml, redirectHtml } from './redirect.js'
import {
  PB_EXTRA,
  PB_PAGE,
  PB_SIDE,
  PE_BODY,
  PE_CREATED,
  PE_MD_TITLE,
  siteRenderer
} from './render.js'
import { routeScan } from './route.js'
import { rssBuild } from './rss.js'
import { robotsEnsure, sitemapBuild } from './sitemap.js'
import { uiPathResolve } from './ui.js'
import { hrefOf, outNorm } from './url.js'

const DEV_PFX_LI = ['/', DEV_DATA_PREFIX, DEV_I18N_PREFIX, '/font/'],
  safeSeg = (seg) =>
    Boolean(seg) &&
    !seg.includes('..') &&
    !seg.includes('/') &&
    !seg.includes('\\'),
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
        if (page) return [lang, page]
      }
      return [lang, null]
    }

    // 2. Stub redirect routes: / or /doc/dev(.html) or /ui/
    const stub_out = outNorm(clean),
      stub_cand_li =
        clean === '/' || clean === '/index.html'
          ? ['index']
          : [stub_out, stub_out + '/index']
    for (const cand of stub_cand_li) {
      const page = page_by_out.get(cand)
      if (page) return ['', page]
    }
    return null
  },
  servePublicFile = (conf, pathname, res) => {
    const pub_rel = pathname.replace(/^\/+/, '')
    if (!pub_rel || pub_rel === '.favicon.hash') return false
    const abs = resolve(conf.public_dir, pub_rel)
    if (!isPathIn(conf.public_dir, abs)) return false
    if (!existsSync(abs) || statSync(abs).isDirectory()) return false
    const type = MIME_MAP[extname(abs)] ?? 'application/octet-stream'
    res.setHeader('Content-Type', type)
    createReadStream(abs).pipe(res)
    return true
  }

// Start live SSG dev server serving both isomorphic HTML and /_d/ JSON endpoints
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
      ext
    }),
    abs_cache = cache_opt
      ? resolve(conf.cwd, cache_opt)
      : resolve(conf.cwd, DEFAULT_CACHE_REL)

  await faviconSync(conf)
  robotsEnsure(conf.public_dir, conf.url)

  const scanInit = () => routeScan(conf)
  let { lang_li, comp_li, page_li } = scanInit()

  const history_map = await historyRead(conf.history_file),
    renderer = await siteRenderer(conf),
    [catalog_file, meta_file, data_driver, entry_map, pkg_ver] =
      await devEntryPrep(conf, lang_li, comp_li, page_li, abs_cache),
    hub = sseHub(),
    entry_asset_map = new Map(),
    ls_cache = new Map(),
    watcher_li = [],
    lsGet = async (lang) => {
      const cached = ls_cache.get(lang)
      if (cached) return cached
      const list = await lsBuild(conf.ui_root, lang, conf.from, comp_li)
      ls_cache.set(lang, list)
      return list
    },
    appAssets = () =>
      entry_asset_map.get('app') || {
        js_li: ['/static/js/app.js'],
        css_li: []
      }

  let prev_catalog = existsSync(catalog_file) ? await read(catalog_file) : '',
    prev_meta = existsSync(meta_file) ? await read(meta_file) : '',
    resolveFirst = null
  const first_ready = new Promise((ok) => {
    resolveFirst = ok
  })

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
              entry_asset_map.set(name, { js_li, css_li })
            }
          }
          if (resolveFirst) {
            resolveFirst()
            resolveFirst = null
          }
          if (!isFirstCompile && !stats?.hasErrors?.()) hub.broadcast('reload')
        })

        const watchDir = (dir, is_ui = false) => {
            if (!existsSync(dir)) return
            let timer = null
            try {
              watcher_li.push(
                watch(dir, { recursive: true }, (_evt, fn) => {
                  const name = String(fn || '')
                  if (
                    name.includes('.cache') ||
                    name.includes('node_modules')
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
                  clearTimeout(timer)
                  timer = setTimeout(() => {
                    renderer.clearCache()
                    if (is_ui) ls_cache.clear()
                    ;({ lang_li, comp_li, page_li } = scanInit())
                    const next_meta = metaCodeGen(
                      conf,
                      lang_li,
                      page_li.map((p) => p.out),
                      DEV_PFX_LI,
                      [],
                      'math.woff2'
                    )
                    if (next_meta !== prev_meta) {
                      prev_meta = next_meta
                      write(meta_file, next_meta)
                    }
                    if (is_ui) {
                      const next_cat = catalogCodeGen(
                        conf.ui_root,
                        conf.site_dir,
                        conf.from,
                        DEFAULT_PKG_NAME,
                        pkg_ver,
                        comp_li,
                        lang_li
                      )
                      if (next_cat !== prev_catalog) {
                        prev_catalog = next_cat
                        write(catalog_file, next_cat)
                        return
                      }
                    }
                    hub.broadcast('reload')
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
        watchDir(conf.site_dir, false)
        watchDir(conf.ui_root, true)
        for (const dir of extra_dir_set) watchDir(dir, false)

        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use(async (req, res, next) => {
            const raw_url = req.url || '/',
              [raw_path] = raw_url.split('?'),
              pathname = decodeURIComponent(raw_path)

            if (pathname === SITE_RELOAD_PATH) return hub.serve(req, res)

            if (
              pathname.startsWith('/static/') ||
              pathname.startsWith(DEV_I18N_PREFIX) ||
              pathname === I18N_WATCH_PATH ||
              pathname.includes('hot-update')
            ) {
              return next()
            }

            if (pathname === '/font/math.woff2') {
              const fp = uiPathResolve(conf.ui_root, MATH_FONT_REL)
              if (!fp) {
                res.statusCode = 404
                res.end()
                return
              }
              res.setHeader('Content-Type', MIME_MAP['.woff2'])
              createReadStream(fp).pipe(res)
              return
            }

            // Live JSON endpoints: /_d/<lang>/_<side_id> and /_d/<lang>/<out>
            if (pathname.startsWith(DEV_DATA_PREFIX)) {
              const rest = pathname.slice(DEV_DATA_PREFIX.length),
                slash = rest.indexOf('/')
              if (slash <= 0) {
                res.statusCode = 404
                res.end('null')
                return
              }
              const lang = rest.slice(0, slash),
                sub = rest.slice(slash + 1)
              if (!safeSeg(lang)) {
                res.statusCode = 400
                res.end('null')
                return
              }
              if (sub.startsWith('_')) {
                const side_id = Number(sub.slice(1)),
                  ls_li = await lsGet(lang),
                  data = await renderer.sideBuild(
                    lang,
                    side_id,
                    page_li,
                    comp_li,
                    history_map,
                    ls_li
                  )
                res.setHeader('Content-Type', MIME_MAP['.json'])
                res.end(JSON.stringify(data))
                return
              }
              const out = outNorm(sub),
                page =
                  page_li.find((p) => p.out === out) ||
                  page_li.find((p) => p.out === out + '/index')
              if (!page || !lang_li.includes(lang)) {
                res.statusCode = 404
                res.end('null')
                return
              }
              const ls_li = await lsGet(lang),
                built = await renderer.pageBuild(
                  page,
                  lang,
                  comp_li,
                  page_li,
                  history_map,
                  ls_li
                )
              res.setHeader('Content-Type', MIME_MAP['.json'])
              res.end(JSON.stringify(built[PB_PAGE]))
              return
            }

            if (servePublicFile(conf, pathname, res)) return

            if (pathname === '/sitemap.xml') {
              res.setHeader('Content-Type', MIME_MAP['.xml'])
              res.end(sitemapBuild({ conf, lang_li, page_li, history_map }))
              return
            }

            if (pathname.endsWith('/rss.xml')) {
              const seg_li = pathname.split('/').filter(Boolean)
              if (
                seg_li.length >= 2 &&
                seg_li.length <= 3 &&
                lang_li.includes(seg_li[0])
              ) {
                const lang = seg_li[0],
                  channel = seg_li.length === 3 ? seg_li[1] : 'true',
                  rss_page_li = page_li.filter((p) => p.rss === channel)
                if (rss_page_li.length > 0) {
                  const ls_li = await lsGet(lang),
                    item_li = []
                  for (const p of rss_page_li) {
                    const built = await renderer.pageBuild(
                      p,
                      lang,
                      comp_li,
                      page_li,
                      history_map,
                      ls_li
                    )
                    item_li.push({
                      out: p.out,
                      title: built[PB_EXTRA][PE_MD_TITLE] || built[PB_PAGE][1],
                      href: hrefOf(lang, p.out, conf.ext),
                      html: built[PB_EXTRA][PE_BODY],
                      created: built[PB_EXTRA][PE_CREATED]
                    })
                  }
                  res.setHeader('Content-Type', MIME_MAP['.xml'])
                  res.end(rssBuild({ conf, lang, channel, item_li }))
                  return
                }
              }
            }

            const serveNotFound = async () => {
                await first_ready
                res.statusCode = 404
                res.setHeader('Content-Type', MIME_MAP['.html'])
                res.end(
                  conf.not_found_view
                    ? await renderer.notFoundPageHtml(
                        lang_li,
                        comp_li,
                        page_li,
                        appAssets()
                      )
                    : notFoundHtml({ conf })
                )
              },
              lang_set = new Set(lang_li),
              matched = parseDevHtmlRoute(pathname, lang_set, page_li)

            if (matched?.[1]) {
              const [lang, page] = matched
              if (!lang) {
                res.setHeader('Content-Type', MIME_MAP['.html'])
                res.end(redirectHtml({ conf, lang_li, out: page.out }))
                return
              }
              await first_ready
              const ls_li = await lsGet(lang),
                lang_idx = lang_li.indexOf(lang),
                route_idx = page_li.indexOf(page),
                built = await renderer.pageBuild(
                  page,
                  lang,
                  comp_li,
                  page_li,
                  history_map,
                  ls_li
                ),
                html = await renderer.pageHtml(
                  built[PB_PAGE],
                  built[PB_SIDE],
                  built[PB_EXTRA],
                  lang,
                  lang_idx,
                  route_idx,
                  page.out,
                  lang_li,
                  comp_li,
                  page_li,
                  appAssets(),
                  [],
                  conf.math_font || '/font/math.woff2'
                )
              res.setHeader('Content-Type', MIME_MAP['.html'])
              res.end(html)
              return
            }

            if (
              matched?.[0] ||
              (!matched && (!extname(pathname) || pathname.endsWith('.html')))
            ) {
              await serveNotFound()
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
    },
    web_conf = rsbuildConf({
      cwd: conf.cwd,
      entry: entry_map,
      from_lang: conf.from,
      is_prod: false,
      asset_prefix: '/',
      disable_html: true,
      extra_plugins: [plugin_site_dev],
      extra_alias: {
        '@webc.site/catalog': catalog_file,
        '@webc.site/meta': meta_file,
        '@webc.site/data': data_driver
      }
    })
  web_conf.dev = { hmr: false, liveReload: false }
  web_conf.server = { port, host, printUrls: false }

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web = await web_rsbuild.startDevServer(),
    url = web.urls[0] ?? 'http://' + host + ':' + web.port + '/'
  GREEN(url)
  return { web, url, conf }
}
