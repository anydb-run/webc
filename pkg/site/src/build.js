import { existsSync, readFileSync, rmSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import read from '@1-/read'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { MODE_DEV, MODE_PROD } from '@webc.site/compile/const.js'
import { fileCopy, isPathIn, posNorm } from '@webc.site/compile/fs.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { SIDE_BLOG, SIDE_DOC, SIDE_UI_LS } from '../../../site/proto.js'
import {
  ASSET_CSS,
  ASSET_FONT,
  ASSET_JS,
  ASSET_JSON,
  ASSET_MIME_LI,
  ASSET_PNG,
  ASSET_SVG,
  bundleEmit,
  diskEmitMake,
  emitPoolMake,
  extResolve,
  urlJoin
} from './asset.js'
import { lsBuild } from './catalog.js'
import { confLoad } from './conf.js'
import {
  DEFAULT_CACHE_REL,
  MATH_FONT_REL,
  MIME_MAP,
  PFX_ASSET,
  PFX_DATA,
  PFX_FONT,
  PFX_I18N,
  SITE_CACHE,
  SITE_CDN_OUT,
  SITE_CONCURRENCY,
  SITE_CONF,
  SITE_DL,
  SITE_EMIT,
  SITE_EXT,
  SITE_FROM,
  SITE_HISTORY,
  SITE_HOST,
  SITE_OUT,
  SITE_PORT,
  SITE_PREFIX,
  SITE_PREVIEW,
  SITE_PUB,
  SITE_SITE_DIR,
  SITE_SUFFIX,
  SITE_TRAN,
  SITE_TRAN_CMD,
  SITE_UI_DIR
} from './const.js'
import { prodEntryPrep } from './entry.js'
import { faviconSync } from './favicon.js'
import { historyRead, historySync } from './history.js'
import { notFoundHtml, redirectHtml } from './redirect.js'
import {
  PB_EXTRA,
  PB_PAGE,
  PB_SIDE,
  PE_BODY,
  PE_CREATED,
  PE_HREF,
  PE_MATH,
  PE_MD_TITLE,
  siteRenderer
} from './render.js'
import { routeScan } from './route.js'
import { rssBuild, rssPathOf } from './rss.js'
import { robotsEnsure, sitemapBuild } from './sitemap.js'
import { uiModLoad, uiPathResolve } from './ui.js'
import { fileOf, stubFileOf } from './url.js'

const copyPublicDir = (public_dir, out_dir) => {
    if (!existsSync(public_dir)) return
    for (const src of walkFiles(public_dir)) {
      const rel = posNorm(relative(public_dir, src))
      if (rel === '.favicon.hash' || rel.endsWith('/.favicon.hash')) continue
      fileCopy(src, join(out_dir, rel))
    }
  },
  collectHistoryInputs = async (page_li, ui_root) => {
    const md_mod = await uiModLoad(ui_root, 'markdown/_.js'),
      out_li = []
    for (const page of page_li) {
      if (page.kind !== 'md' || !page.from_file) continue
      const content = await read(page.from_file),
        [, , meta] = md_mod.mdBrief(content)
      out_li.push({
        path: page.out,
        abs_file: page.from_file,
        content,
        front_date: meta?.date ? String(meta.date) : ''
      })
    }
    return out_li
  },
  // Normalize array-based siteBuild(cwd, opt_li) or CLI object options into a flat option array
  optNorm = (first, second) => {
    // [cwd, conf, site_dir, ui_dir, from_lang, out, ext, cache_dir, cdn_out, prefix, suffix, emit, concurrency, tran, write_history, preview, port, host, dlCmd, pubCmd, tranCmd]
    const cfg = [
      process.cwd(),
      '',
      'site',
      '',
      '',
      '',
      undefined,
      '',
      '',
      undefined,
      undefined,
      null,
      16,
      false,
      true,
      false,
      4173,
      '127.0.0.1',
      null,
      null,
      null
    ]
    if (typeof first === 'string') {
      cfg[0] = first
      for (const [k, v] of second || []) {
        if (k === SITE_CONF) cfg[1] = v
        else if (k === SITE_SITE_DIR) cfg[2] = v
        else if (k === SITE_UI_DIR) cfg[3] = v
        else if (k === SITE_FROM) cfg[4] = v
        else if (k === SITE_OUT) cfg[5] = v
        else if (k === SITE_EXT) cfg[6] = v
        else if (k === SITE_CACHE) cfg[7] = v
        else if (k === SITE_CDN_OUT) cfg[8] = v
        else if (k === SITE_PREFIX) cfg[9] = v
        else if (k === SITE_SUFFIX) cfg[10] = v
        else if (k === SITE_EMIT) cfg[11] = v
        else if (k === SITE_CONCURRENCY) cfg[12] = v
        else if (k === SITE_TRAN) cfg[13] = v
        else if (k === SITE_HISTORY) cfg[14] = v
        else if (k === SITE_PREVIEW) cfg[15] = v
        else if (k === SITE_PORT) cfg[16] = v
        else if (k === SITE_HOST) cfg[17] = v
        else if (k === SITE_DL) cfg[18] = v
        else if (k === SITE_PUB) cfg[19] = v
        else if (k === SITE_TRAN_CMD) cfg[20] = v
      }
      return cfg
    }
    const o = first || {}
    if (o.cwd !== undefined) cfg[0] = o.cwd
    if (o.conf !== undefined) cfg[1] = o.conf
    if (o.site_dir !== undefined) cfg[2] = o.site_dir
    if (o.ui_dir !== undefined) cfg[3] = o.ui_dir
    if (o.from_lang !== undefined) cfg[4] = o.from_lang
    if (o.out !== undefined) cfg[5] = o.out
    if (o.ext !== undefined) cfg[6] = o.ext
    if (o.cache_dir !== undefined) cfg[7] = o.cache_dir
    if (o.cdn_out !== undefined) cfg[8] = o.cdn_out
    if (o.cdn_prefix !== undefined) cfg[9] = o.cdn_prefix
    if (o.suffix !== undefined) cfg[10] = o.suffix
    if (o.emit !== undefined) cfg[11] = o.emit
    if (o.concurrency !== undefined) cfg[12] = o.concurrency
    if (o.tran !== undefined) cfg[13] = o.tran
    if (o.write_history !== undefined) cfg[14] = o.write_history
    if (o.preview !== undefined) cfg[15] = o.preview
    if (o.port !== undefined) cfg[16] = o.port
    if (o.host !== undefined) cfg[17] = o.host
    if (o.dlCmd !== undefined) cfg[18] = o.dlCmd
    if (o.pubCmd !== undefined) cfg[19] = o.pubCmd
    if (o.tranCmd !== undefined) cfg[20] = o.tranCmd
    return cfg
  },
  // Local preview HTTP server supporting both HTML routes and extensionless flat-hash CDN assets via MIME lookup
  previewServe = (out_dir, cdn_dir, cdn_pfx, mime_map, host, port) =>
    Bun.serve({
      hostname: host,
      port,
      fetch: (req) => {
        const pathname = decodeURIComponent(new URL(req.url).pathname)

        // Serve flat-hash CDN assets when prefix is local (e.g. /a/)
        if (
          cdn_pfx.startsWith('/') &&
          pathname.startsWith(cdn_pfx) &&
          cdn_dir
        ) {
          const key = pathname.slice(cdn_pfx.length)
          if (key && !key.includes('/') && !key.includes('..')) {
            const fp = resolve(cdn_dir, key)
            if (
              isPathIn(cdn_dir, fp) &&
              existsSync(fp) &&
              !statSync(fp).isDirectory()
            ) {
              const kind = mime_map.get(key),
                type = kind
                  ? ASSET_MIME_LI[kind]
                  : (MIME_MAP[extname(fp)] ?? 'application/octet-stream')
              return new Response(Bun.file(fp), {
                headers: {
                  'Content-Type': type,
                  'Cache-Control': 'public, max-age=31536000, immutable'
                }
              })
            }
          }
        }

        const rel = pathname.replace(/^\/+/, ''),
          cand_li = [
            rel ? resolve(out_dir, rel) : resolve(out_dir, 'index.html'),
            resolve(out_dir, rel, 'index.html'),
            ...(rel && !rel.endsWith('.html')
              ? [resolve(out_dir, rel + '.html')]
              : [])
          ]

        for (const cand of cand_li) {
          if (!isPathIn(out_dir, cand)) continue
          if (existsSync(cand) && !statSync(cand).isDirectory()) {
            const type = MIME_MAP[extname(cand)] ?? 'application/octet-stream'
            return new Response(Bun.file(cand), {
              headers: { 'Content-Type': type }
            })
          }
        }

        const page_404 = join(out_dir, '404.html')
        if (existsSync(page_404)) {
          return new Response(Bun.file(page_404), {
            status: 404,
            headers: { 'Content-Type': MIME_MAP['.html'] }
          })
        }
        return new Response('Not Found', { status: 404 })
      }
    })

// Build content-addressed flat-hash CDN assets + isomorphic static HTML site
export default async (first = {}, second = []) => {
  const [
      cwd,
      conf_opt,
      site_dir,
      ui_dir,
      from_lang,
      out,
      ext,
      cache_opt,
      cdn_out_opt,
      cdn_prefix_opt,
      suffix_opt,
      customEmit,
      concurrency,
      tran,
      write_history,
      preview,
      port,
      host,
      dlCmd,
      pubCmd,
      tranCmd
    ] = optNorm(first, second),
    conf = await confLoad({
      cwd,
      conf: conf_opt,
      site_dir,
      ui_dir,
      from_lang,
      out,
      ext,
      cdn_out: cdn_out_opt,
      cdn_prefix: cdn_prefix_opt,
      suffix: suffix_opt
    })

  if (tran && tranCmd) {
    const conf_nt = join(conf.cwd, 'i18n.nt')
    await tranCmd(
      existsSync(conf_nt)
        ? { cwd: conf.cwd, from_lang: conf.from }
        : {
            cwd: conf.cwd,
            dir_li: [conf.ui_dir, conf.site_dir],
            from_lang: conf.from
          }
    )
  }

  const fav_res = await faviconSync(conf)
  robotsEnsure(conf.public_dir, conf.url)

  const { lang_li, comp_li, page_li } = routeScan(conf),
    history_input_li = write_history
      ? await collectHistoryInputs(page_li, conf.ui_root)
      : [],
    history_map = write_history
      ? await historySync(conf.history_file, history_input_li, conf.cwd)
      : await historyRead(conf.history_file),
    abs_cache = cache_opt
      ? resolve(conf.cwd, cache_opt)
      : resolve(conf.cwd, DEFAULT_CACHE_REL),
    bundle_dir = join(abs_cache, 'bundle'),
    pfx_li = conf.cdn_pfx_li,
    suffix = conf.cdn_suffix,
    mime_record_li = []

  // Clean output directories before build
  rmSync(conf.out_dir, { recursive: true, force: true })
  if (!customEmit && !isPathIn(conf.out_dir, conf.cdn_out_dir)) {
    rmSync(conf.cdn_out_dir, { recursive: true, force: true })
  }

  const rawEmit = customEmit || diskEmitMake(conf.cdn_out_dir, mime_record_li),
    [emit, emitStats] = emitPoolMake(rawEmit, suffix, concurrency)

  // Step 1: Compile i18n bundles and emit content-addressed JS arrays
  const i18n_res = await compileNt({
      dir_li: [conf.ui_dir, conf.site_dir],
      cwd: conf.cwd,
      from_lang: conf.from,
      mode: MODE_PROD,
      suffix: extResolve(ASSET_JS, suffix),
      include_demo: false
    }),
    demo_i18n_res = await compileNt({
      dir_li: [conf.ui_dir],
      cwd: conf.cwd,
      from_lang: conf.from,
      mode: MODE_DEV,
      demo_only: true,
      allow_empty: true
    }),
    i18n_by_lang = new Map(i18n_res.asset_li.map((a) => [a.lang, a.code])),
    fb_i18n_code = i18n_by_lang.get(conf.from) || 'export default []',
    i18n_hash_li = await Promise.all(
      lang_li.map((lang) =>
        emit(i18n_by_lang.get(lang) || fb_i18n_code, ASSET_JS)
      )
    ),
    demo_by_comp = new Map()

  for (const asset of demo_i18n_res.asset_li) {
    let map = demo_by_comp.get(asset.comp_key)
    if (!map) {
      map = new Map()
      demo_by_comp.set(asset.comp_key, map)
    }
    map.set(asset.lang, asset.code)
  }

  const demo_manifest = {}
  for (const [comp_key, meta] of Object.entries(demo_i18n_res.manifest)) {
    const code_map = demo_by_comp.get(comp_key) || new Map(),
      hash_li = await Promise.all(
        meta.lang_li.map((l) =>
          emit(code_map.get(l) || 'export default []', ASSET_JS)
        )
      )
    demo_manifest[comp_key] = {
      keys: meta.keys,
      lang_li: meta.lang_li,
      base_rel: [pfx_li[PFX_I18N], hash_li]
    }
  }

  // Step 2: Build isomorphic page data + shared sides + per-language hash pack JS (parse MD once)
  const renderer = await siteRenderer(conf),
    lang_built_li = [],
    lang_hash_li = [],
    stub_title_map = new Map()
  let any_math = false

  for (let l_idx = 0; l_idx < lang_li.length; ++l_idx) {
    const lang = lang_li[l_idx],
      ls_li = await lsBuild(conf.ui_root, lang, conf.from, comp_li),
      [side_doc, side_blog] = await Promise.all([
        renderer.sideBuild(
          lang,
          SIDE_DOC,
          page_li,
          comp_li,
          history_map,
          ls_li
        ),
        renderer.sideBuild(
          lang,
          SIDE_BLOG,
          page_li,
          comp_li,
          history_map,
          ls_li
        )
      ]),
      side_hash_li = [
        '',
        side_doc?.length
          ? await emit(JSON.stringify(side_doc), ASSET_JSON)
          : '',
        side_blog ? await emit(JSON.stringify(side_blog), ASSET_JSON) : '',
        await emit(JSON.stringify(ls_li), ASSET_JSON)
      ],
      built_pages = [],
      page_hash_tasks = []

    for (const page of page_li) {
      const built = await renderer.pageBuild(
        page,
        lang,
        comp_li,
        page_li,
        history_map,
        ls_li
      )
      if (built[PB_EXTRA][PE_MATH]) any_math = true
      if (lang === conf.from) stub_title_map.set(page.out, built[PB_PAGE][1])
      built_pages.push(built)
      page_hash_tasks.push(emit(JSON.stringify(built[PB_PAGE]), ASSET_JSON))
    }

    const page_hash_li = await Promise.all(page_hash_tasks),
      pack_code =
        'export default ' + JSON.stringify([side_hash_li, page_hash_li]),
      pack_hash = await emit(pack_code, ASSET_JS)

    lang_hash_li.push([i18n_hash_li[l_idx], pack_hash])
    lang_built_li.push(built_pages)
  }

  // Emit self-hosted math font if any page uses formulas and no custom math_font URL is set
  let font_math_key = '',
    math_font_url = conf.math_font || ''
  if (any_math && !conf.math_font) {
    const font_src = uiPathResolve(conf.ui_root, MATH_FONT_REL)
    if (font_src) {
      font_math_key = await emit(readFileSync(font_src), ASSET_FONT)
      math_font_url = urlJoin(pfx_li[PFX_FONT], font_math_key)
    }
  } else if (conf.math_font) {
    font_math_key = conf.math_font
  }

  // Step 3: Prepare single prod entry + Rsbuild flat-hash bundle + emit bundle assets
  const [catalog_file, meta_file, data_driver, entry_map, pkg_ver] =
      await prodEntryPrep(
        conf,
        lang_li,
        comp_li,
        page_li,
        abs_cache,
        pfx_li,
        lang_hash_li,
        font_math_key
      ),
    flat_ext_li = [
      extResolve(ASSET_JS, suffix),
      extResolve(ASSET_CSS, suffix),
      extResolve(ASSET_FONT, suffix),
      extResolve(ASSET_SVG, suffix),
      extResolve(ASSET_PNG, suffix)
    ],
    rsbuild_config = rsbuildConf({
      cwd: conf.cwd,
      entry: entry_map,
      out_dir: bundle_dir,
      clean_dist: true,
      flat_hash: true,
      flat_ext_li,
      asset_prefix: pfx_li[PFX_ASSET],
      disable_html: true,
      emit_manifest: true,
      from_lang: conf.from,
      is_prod: true,
      manifest: i18n_res.manifest,
      demo_manifest,
      extra_alias: {
        '@webc.site/catalog': catalog_file,
        '@webc.site/meta': meta_file,
        '@webc.site/data': data_driver
      }
    }),
    rsbuild = await createRsbuild({ rsbuildConfig: rsbuild_config })

  await rsbuild.build()

  const mf_path = join(bundle_dir, 'manifest.json'),
    mf_json = existsSync(mf_path) ? JSON.parse(await read(mf_path)) : {},
    [app_js_li, app_css_li] = await bundleEmit(
      bundle_dir,
      mf_json,
      emit,
      'app',
      pfx_li[PFX_ASSET]
    ),
    app_assets = { js_li: app_js_li, css_li: app_css_li }

  // Emit standalone CDN component package under dist/site/c when requested
  if (dlCmd && pubCmd) {
    const dl_res = await dlCmd({
      ui_dir: conf.ui_dir,
      cwd: conf.cwd,
      from_lang: conf.from,
      out: join(abs_cache, 'dl')
    })
    await pubCmd({
      dl_dir: dl_res.out_dir,
      cwd: conf.cwd,
      out: join(conf.out_dir, 'c'),
      version: pkg_ver
    })
  }

  // Step 4: Write static HTML pages, RSS feeds, redirect stubs, 404.html, sitemap, and public files
  for (let l_idx = 0; l_idx < lang_li.length; ++l_idx) {
    const lang = lang_li[l_idx],
      built_pages = lang_built_li[l_idx],
      [i18n_key, pack_key] = lang_hash_li[l_idx],
      preload_li = [
        urlJoin(pfx_li[PFX_I18N], i18n_key),
        urlJoin(pfx_li[PFX_DATA], pack_key)
      ].filter(Boolean),
      rss_bucket_map = new Map()

    for (let r_idx = 0; r_idx < page_li.length; ++r_idx) {
      const page = page_li[r_idx],
        built = built_pages[r_idx],
        html = await renderer.pageHtml(
          built[PB_PAGE],
          built[PB_SIDE],
          built[PB_EXTRA],
          lang,
          l_idx,
          r_idx,
          page.out,
          lang_li,
          comp_li,
          page_li,
          app_assets,
          preload_li,
          math_font_url
        )

      write(join(conf.out_dir, fileOf(lang, page.out, conf.ext)), html)

      if (page.rss) {
        let bucket = rss_bucket_map.get(page.rss)
        if (!bucket) {
          bucket = []
          rss_bucket_map.set(page.rss, bucket)
        }
        bucket.push({
          out: page.out,
          title: built[PB_EXTRA][PE_MD_TITLE] || built[PB_PAGE][1],
          href: built[PB_EXTRA][PE_HREF],
          html: built[PB_EXTRA][PE_BODY],
          created: built[PB_EXTRA][PE_CREATED]
        })
      }
    }

    for (const [channel, item_li] of rss_bucket_map) {
      const rss_rel = rssPathOf(lang, channel).replace(/^\/+/, '')
      write(
        join(conf.out_dir, rss_rel),
        rssBuild({ conf, lang, channel, item_li })
      )
    }
  }

  for (const page of page_li) {
    write(
      join(conf.out_dir, stubFileOf(page.out, conf.ext)),
      redirectHtml({
        conf,
        lang_li,
        out: page.out,
        title: stub_title_map.get(page.out) || conf.name
      })
    )
  }

  const from_idx = Math.max(0, lang_li.indexOf(conf.from)),
    nf_preload_li = lang_hash_li[from_idx]
      ? [urlJoin(pfx_li[PFX_I18N], lang_hash_li[from_idx][0])].filter(Boolean)
      : [],
    html_404 = conf.not_found_view
      ? await renderer.notFoundPageHtml(
          lang_li,
          comp_li,
          page_li,
          app_assets,
          nf_preload_li
        )
      : notFoundHtml({ conf })
  write(join(conf.out_dir, '404.html'), html_404)
  write(
    join(conf.out_dir, 'sitemap.xml'),
    sitemapBuild({ conf, lang_li, page_li, history_map })
  )
  copyPublicDir(conf.public_dir, conf.out_dir)

  // Save extensionless MIME lookup for local preview (outside publish dir)
  if (!customEmit && mime_record_li.length > 0) {
    write(join(abs_cache, 'mime.json'), JSON.stringify(mime_record_li))
  }

  const [emit_cnt, dedup_cnt] = emitStats(),
    out_res = {
      out_dir: conf.out_dir,
      cdn_out_dir: conf.cdn_out_dir,
      comp_li: comp_li.map((c) => c.name),
      lang_li,
      route_li: page_li.map((p) => p.out),
      lang_hash_li,
      pfx_li,
      font_math_key,
      emit_cnt,
      dedup_cnt,
      page_count: page_li.length,
      any_math,
      favicon_generated: fav_res.generated
    }

  if (preview) {
    const mime_map = new Map(mime_record_li),
      server = previewServe(
        conf.out_dir,
        conf.cdn_out_dir,
        pfx_li[PFX_DATA],
        mime_map,
        host,
        port
      ),
      url = 'http://' + host + ':' + server.port + '/'
    GREEN(url)
    out_res.server = server
    out_res.url = url
  }

  return out_res
}
