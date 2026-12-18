import { existsSync, rmSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import read from '@1-/read'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { fileCopy, isPathIn } from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { SIDE_BLOG, SIDE_DOC, SIDE_UI_LS } from '../../../site/proto.js'
import {
  ASSET_CSS,
  ASSET_FONT,
  ASSET_JS,
  ASSET_MIME_LI,
  ASSET_PNG,
  ASSET_SVG,
  bundleEmit,
  bundleExt,
  diskEmitMake,
  emitPoolMake
} from './asset.js'
import { lsBuild } from './catalog.js'
import { confLoad } from './conf.js'
import {
  DEFAULT_CACHE_REL,
  MIME_MAP,
  PFX_ASSET,
  PFX_DATA,
  PFX_I18N
} from './const.js'
import { appEntryPrep, prodEntryPrep } from './entry.js'
import publicSync, { publicCopy } from './public.js'
import { historyRead, historySync } from './history.js'
import { langCompile, packEmit } from './pack.js'
import { notFoundHtml, redirectMake } from './redirect.js'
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
import { sitemapBuild } from './sitemap.js'
import jobNew from '@webc.site/compile/job.js'
import { uiModLoad } from './ui.js'
import { fileOf, stubFileOf, urlJoin } from './url.js'

const historyInputCollect = async (page_li, ui_root) => {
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
const build = async ({
  cache_dir: cache_opt,
  emit: customEmit,
  concurrency = 16,
  tran,
  write_history = true,
  preview,
  port: port_opt,
  host: host_opt,
  publish,
  translate,
  extensions,
  mode = 'page',
  ...opt
}) => {
  const conf = await confLoad({ ...opt, mode }),
    app = mode === 'app',
    s3 = mode === 's3'

  if (tran ?? conf.tran) await translate?.(conf)

  const cache_root = resolve(conf.cwd, cache_opt || DEFAULT_CACHE_REL),
    favicon_generated = !app && (await publicSync(conf, cache_root)),
    { lang_li, comp_li, page_li } = routeScan(conf),
    history_input_li = write_history
      ? await historyInputCollect(page_li, conf.ui_root)
      : [],
    history_map = write_history
      ? await historySync(conf.history_file, history_input_li, conf.cwd)
      : await historyRead(conf.history_file),
    abs_cache = join(cache_root, mode),
    bundle_dir = join(abs_cache, 'bundle'),
    pfx_li = conf.cdn_pfx_li,
    suffix = { all: conf.cdn_suffix, ...extensions },
    mime_record_li = []

  if (!app && isPathIn(conf.cdn_out_dir, conf.out_dir)) {
    throw new Error('CDN output must not contain the site root')
  }
  // Clean only the selected target.
  rmSync(conf.out_dir, { recursive: true, force: true })
  if (!app && !customEmit && !isPathIn(conf.out_dir, conf.cdn_out_dir)) {
    rmSync(conf.cdn_out_dir, { recursive: true, force: true })
  }
  if (s3) rmSync(join(conf.out_dir, '../mime.json'), { force: true })

  const diskEmit = diskEmitMake(conf.cdn_out_dir, mime_record_li),
    rawEmit =
      customEmit ||
      (async (buf, kind, ext, hash) => {
        const key = diskEmit(buf, kind, ext, hash)
        await conf.upload?.(key, buf, ASSET_MIME_LI[kind])
        return key
      }),
    [emit, emitStats] = emitPoolMake(rawEmit, suffix, concurrency),
    { manifest, asset_li, demo_manifest, hash_li } = await langCompile(
      conf,
      lang_li,
      emit
    )

  // Render the data once for both the static site and the offline app.
  const [sideBuild, pageBuild, pageHtml, notFoundPageHtml, , appHtml] =
      await siteRenderer(conf),
    lang_built_li = [],
    lang_hash_li = [],
    stub_title_map = new Map()
  let any_math = false

  for (let l_idx = 0; l_idx < lang_li.length; ++l_idx) {
    const lang = lang_li[l_idx],
      ls_li = await lsBuild(conf.ui_root, lang, conf.from, comp_li),
      [side_doc, side_blog] = await Promise.all([
        sideBuild(lang, SIDE_DOC, page_li, comp_li, history_map, ls_li),
        sideBuild(lang, SIDE_BLOG, page_li, comp_li, history_map, ls_li)
      ]),
      side_li = [null, side_doc?.length ? side_doc : null, side_blog, ls_li],
      built_page_li = []

    for (const page of page_li) {
      const built = await pageBuild(
        page,
        lang,
        comp_li,
        page_li,
        history_map,
        ls_li
      )
      if (built[PB_EXTRA][PE_MATH]) any_math = true
      if (lang === conf.from) stub_title_map.set(page.out, built[PB_PAGE][1])
      built_page_li.push(built)
    }

    const tuple_li = built_page_li.map((built) => built[PB_PAGE])
    if (app) {
      lang_built_li.push([side_li, tuple_li])
      continue
    }
    lang_hash_li.push([hash_li[l_idx], await packEmit(side_li, tuple_li, emit)])
    lang_built_li.push(built_page_li)
  }

  // Use configured math CSS URL when any page contains formulas
  const math_font_url = any_math ? conf.math_font : '',
    font_math_key = math_font_url

  // Build the browser entry after all language packs have their final keys.
  const [catalog_file, meta_file, data_driver, entry_map, pkg_ver] = app
      ? await appEntryPrep(
          conf,
          lang_li,
          comp_li,
          page_li,
          abs_cache,
          asset_li,
          lang_built_li
        )
      : await prodEntryPrep(
          conf,
          lang_li,
          comp_li,
          page_li,
          abs_cache,
          pfx_li,
          lang_hash_li,
          font_math_key
        ),
    flat_ext_li = app
      ? null
      : [
          bundleExt(ASSET_JS, suffix),
          bundleExt(ASSET_CSS, suffix),
          bundleExt(ASSET_FONT, suffix),
          bundleExt(ASSET_SVG, suffix),
          bundleExt(ASSET_PNG, suffix)
        ],
    rsbuild_config = rsbuildConf({
      cwd: conf.cwd,
      entry: entry_map,
      out_dir: bundle_dir,
      clean_dist: true,
      flat_hash: true,
      single_bundle: app,
      imports: conf.imports,
      flat_ext_li,
      asset_prefix: pfx_li[PFX_ASSET],
      disable_html: true,
      emit_manifest: true,
      from_lang: conf.from,
      is_prod: true,
      manifest,
      demo_manifest,
      extra_alias: {
        '@webc.site/inline': join(abs_cache, 'data.js'),
        '@webc.site/catalog': catalog_file,
        '@webc.site/meta': meta_file,
        '@webc.site/data': data_driver
      }
    }),
    // Public files go to the page root, never into the intermediate CDN bundle.
    rsbuild = await createRsbuild({
      rsbuildConfig: { ...rsbuild_config, server: { publicDir: false } }
    })

  await rsbuild.build()

  if (app) {
    const file_li = walkFiles(bundle_dir).filter(
      (file) => !file.endsWith('/manifest.json')
    )
    if (file_li.length !== 1 || !file_li[0].endsWith('.js')) {
      throw new Error('Unexpected offline bundle files: ' + file_li.join(', '))
    }
    fileCopy(file_li[0], join(conf.out_dir, 'app.js'))
    write(join(conf.out_dir, 'index.html'), await appHtml())
  } else {
    const redirectHtml = await redirectMake(conf),
      mf_json = JSON.parse(await read(join(bundle_dir, 'manifest.json'))),
      [app_js_li, app_css_li] = await bundleEmit(
        bundle_dir,
        mf_json,
        emit,
        'app',
        pfx_li[PFX_ASSET]
      ),
      app_asset_pair = [app_js_li, app_css_li]

    // Only page builds serve the standalone component package at /c/.
    if (mode === 'page') await publish?.(conf, abs_cache, pkg_ver)

    // Write the pages and feeds only after asset emission succeeds.
    for (let l_idx = 0; l_idx < lang_li.length; ++l_idx) {
      const lang = lang_li[l_idx],
        built_page_li = lang_built_li[l_idx],
        [i18n_key, pack_key] = lang_hash_li[l_idx],
        preload_li = [
          urlJoin(pfx_li[PFX_I18N], i18n_key),
          urlJoin(pfx_li[PFX_DATA], pack_key)
        ].filter(Boolean),
        rss_bucket_map = new Map()

      for (let r_idx = 0; r_idx < page_li.length; ++r_idx) {
        const page = page_li[r_idx],
          built = built_page_li[r_idx],
          html = await pageHtml(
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
            app_asset_pair,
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
        redirectHtml(lang_li, page.out, stub_title_map.get(page.out))
      )
    }

    const from_idx = Math.max(0, lang_li.indexOf(conf.from)),
      nf_preload_li = lang_hash_li[from_idx]
        ? [urlJoin(pfx_li[PFX_I18N], lang_hash_li[from_idx][0])].filter(Boolean)
        : [],
      html_404 = conf.not_found_view
        ? await notFoundPageHtml(
            lang_li,
            comp_li,
            page_li,
            app_asset_pair,
            nf_preload_li
          )
        : notFoundHtml(conf)
    write(join(conf.out_dir, '404.html'), html_404)
    write(
      join(conf.out_dir, 'sitemap.xml'),
      sitemapBuild({ conf, lang_li, page_li, history_map })
    )
    await publicCopy(conf)

    if (!s3) write(join(conf.out_dir, '.nojekyll'), '')
    // Save extensionless MIME lookup for local preview (outside publish dir)
    if (!customEmit && mime_record_li.length > 0) {
      write(join(abs_cache, 'mime.json'), JSON.stringify(mime_record_li))
      if (s3) {
        write(
          join(conf.out_dir, '../mime.json'),
          JSON.stringify(
            Object.fromEntries(
              mime_record_li
                .toSorted()
                .map(([key, kind]) => [key, ASSET_MIME_LI[kind]])
            )
          )
        )
      }
    }
  }

  const [emit_cnt, dedup_cnt] = emitStats(),
    out_res = {
      mode,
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
      favicon_generated
    }

  if (preview) {
    const host = host_opt ?? conf.preview_host,
      mime_map = new Map(mime_record_li),
      server = previewServe(
        conf.out_dir,
        conf.cdn_out_dir,
        pfx_li[PFX_DATA],
        mime_map,
        host,
        port_opt ?? conf.preview_port
      ),
      url = 'http://' + host + ':' + server.port + '/'
    GREEN(url)
    out_res.server = server
    out_res.url = url
  }

  return out_res
}

export const init = (cwd) => {
  const options = { cwd }
  return jobNew(options, (update) => {
    const extension = (patch) =>
      update({ extensions: { ...options.extensions, ...patch } })
    return {
      setConf: (conf) => update({ conf }),
      setSiteDir: (site_dir) => update({ site_dir }),
      setUiDir: (ui_dir) => update({ ui_dir }),
      setFromLang: (from_lang) => update({ from_lang }),
      setOut: (out) => update({ out }),
      setExt: (ext) => update({ ext }),
      setCacheDir: (cache_dir) => update({ cache_dir }),
      setCdnOut: (cdn_out) => update({ cdn_out }),
      setCdnPrefix: (cdn_prefix) => update({ cdn_prefix }),
      setSuffix: (suffix) => update({ suffix }),
      setJsSuffix: (js) => extension({ js }),
      setCssSuffix: (css) => extension({ css }),
      setJsonSuffix: (json) => extension({ json }),
      setWoff2Suffix: (woff2) => extension({ woff2 }),
      setSvgSuffix: (svg) => extension({ svg }),
      setPngSuffix: (png) => extension({ png }),
      setBinSuffix: (bin) => extension({ bin }),
      setEmit: (emit) => update({ emit }),
      setConcurrency: (concurrency) => update({ concurrency }),
      setTran: (tran) => update({ tran }),
      setWriteHistory: (write_history) => update({ write_history }),
      setPreview: (preview) => update({ preview }),
      setPort: (port) => update({ port }),
      setHost: (host) => update({ host }),
      setPublish: (publish) => update({ publish }),
      setTranslate: (translate) => update({ translate }),
      setMode: (mode) => update({ mode }),
      setExtensionless: (extensionless) => update({ extensionless }),
      setImportmap: (importmap) => update({ importmap }),
      build: build.bind(null, options)
    }
  })
}
