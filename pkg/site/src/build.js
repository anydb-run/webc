import outputNew from './output.js'
import bootCode from './boot.js'
import {
  put,
  memoryEmit,
  publicFiles,
  bundleMemory,
  previewMemory
} from './s3.js'
import { rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import { bundleEmit, bundleRead } from './bundle.js'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { fileCopy, isPathIn } from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { FLAG_MATH, P_FLAGS, P_TITLE } from './proto.js'
import { siteGen } from './gen.js'
import {
  ASSET_CSS,
  ASSET_FONT,
  ASSET_JS,
  ASSET_PNG,
  ASSET_SVG,
  bundleExt,
  diskEmitMake,
  emitLimit,
  emitNew
} from './asset.js'
import { confLoad } from './conf.js'
import { BOOT_KEY, DEFAULT_CACHE_REL, PFX_ASSET, PFX_DATA } from './const.js'
import { appEntryPrep, prodEntryPrep } from './entry.js'
import previewServe from './preview.js'
import publicSync, { publicCopy } from './public.js'
import { historyRead, historySync } from './history.js'
import { langCompile, langEmit, packEmit } from './pack.js'
import { PB_PAGE, siteRenderer } from './render.js'
import { pugAliasMap, pugSearchDirs } from './resolve.js'
import { routeScan } from './route.js'
import jobNew from '@webc.site/compile/job.js'

const historyInput = (page_li) =>
  page_li
    .filter((page) => page.source)
    .map(({ out, source: { abs_file, content, meta } }) => ({
      path: out,
      abs_file,
      content,
      front_date: meta.date
    }))

// Build content-addressed flat-hash CDN assets + isomorphic static HTML site
const build = async ({
  cache_dir: cache_opt,
  emit: customEmit,
  concurrency = 16,
  tran,
  write_history = true,
  s3_hooks = true,
  progress,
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
    s3 = mode === 's3',
    hooks = s3 && s3_hooks && !preview,
    entries = new Map(),
    bundle = new Map(),
    assets = new Map(),
    pages = new Map()

  if (s3 && preview) conf.cdn_pfx_li.fill('/_assets/')
  if (tran ?? (!s3 && conf.tran)) await translate?.(conf)

  progress?.('扫描路由与翻译')
  const cache_root = resolve(conf.cwd, cache_opt || DEFAULT_CACHE_REL),
    route = routeScan(conf),
    { lang_li, comp_li, page_li } = route
  await siteGen(conf, route)
  progress?.('编译语言包', lang_li.length)
  const [[manifest, asset_li, demo], favicon_generated, history_map] =
      await Promise.all([
        langCompile(conf, lang_li, route.draft_comp_li),
        !app && !s3 && publicSync(conf, cache_root),
        !s3 && write_history
          ? historySync(conf.history_file, historyInput(page_li), conf.cwd)
          : historyRead(conf.history_file)
      ]),
    abs_cache = join(cache_root, mode),
    bundle_dir = join(abs_cache, 'bundle'),
    pfx_li = conf.cdn_pfx_li,
    suffix = { all: conf.cdn_suffix, ...extensions },
    mime_record_li = []

  if (!s3) {
    if (!app && isPathIn(conf.cdn_out_dir, conf.out_dir)) {
      throw new Error('CDN output must not contain the site root')
    }
    // Clean only the selected target.
    rmSync(conf.out_dir, { recursive: true, force: true })
    if (!app && !customEmit && !isPathIn(conf.out_dir, conf.cdn_out_dir)) {
      rmSync(conf.cdn_out_dir, { recursive: true, force: true })
    }
  }

  const custom = customEmit && emitLimit(customEmit, concurrency),
    save = s3
      ? memoryEmit(assets, pfx_li[PFX_ASSET], custom)
      : custom || diskEmitMake(conf.cdn_out_dir, mime_record_li),
    [emit, emitStats] = emitNew(save, suffix),
    [hash_li, demo_manifest] = app
      ? [[], {}]
      : await langEmit(conf, asset_li, demo, emit)

  const [[, , languageBuild], renderer, appHtml] = await siteRenderer(
      conf,
      route,
      history_map,
      emit
    ),
    [languageWrite, indexWrite] = app
      ? []
      : await outputNew(conf, route, history_map, pages, renderer),
    lang_built_li = [],
    pack_li = []
  let any_math = false,
    title_li

  progress?.(
    s3 ? '生成页面数据与 HTML' : '生成页面数据',
    lang_li.length * page_li.length
  )
  for (const lang of lang_li) {
    const [side_li, built_li] = await languageBuild(lang),
      tuple_li = built_li.map((built) => built[PB_PAGE])
    any_math ||= tuple_li.some((tuple) => tuple[P_FLAGS] & FLAG_MATH)
    if (app) {
      lang_built_li.push([side_li, tuple_li])
      continue
    }
    if (lang === conf.default_lang)
      title_li = tuple_li.map((tuple) => tuple[P_TITLE])
    pack_li.push(await packEmit(side_li, tuple_li, emit))
    // A fixed entry lets S3 release each language before bundling the next.
    if (s3) await languageWrite(lang, built_li)
    else lang_built_li.push(built_li)
  }

  // Use configured math CSS URL when any page contains formulas
  const font_math_key = any_math ? conf.math_font : ''

  // Build the browser entry after all language packs have their final keys.
  progress?.('打包脚本与样式')
  const [catalog_file, meta_file, data_driver, entry_map, pkg_ver] = app
      ? await appEntryPrep(conf, route, abs_cache, asset_li, lang_built_li)
      : await prodEntryPrep(
          conf,
          route,
          abs_cache,
          hash_li,
          pack_li,
          font_math_key,
          s3 ? entries.set.bind(entries) : write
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
      clean_dist: !s3,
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
      pug_dirs: pugSearchDirs(conf.pug_dir),
      extra_alias: {
        '@webc.site/site': import.meta.dirname,
        '@webc.site/ui': conf.webc_ui_root,
        ...pugAliasMap(conf.pug_dir),
        '@webc.site/inline': join(abs_cache, 'data.js'),
        '@webc.site/catalog': catalog_file,
        '@webc.site/meta': meta_file,
        '@webc.site/data': data_driver
      }
    })
  // Public files go to the page root, never into the intermediate CDN bundle.

  if (s3) bundleMemory(rsbuild_config, entries, bundle)
  const rsbuild = await createRsbuild({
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
    progress?.(s3 ? '生成启动脚本与站点地图' : '生成 HTML 与站点地图')
    const files = s3 ? bundle : await bundleRead(bundle_dir),
      {
        entries: {
          app: { initial }
        }
      } = JSON.parse(files.get('manifest.json').toString()),
      [js_li, css_li] = await bundleEmit(
        files,
        initial,
        emit,
        pfx_li[PFX_ASSET]
      ),
      assets_pair = [js_li, css_li]
    if (!s3) {
      await publish?.(conf, abs_cache, pkg_ver)
      for (const [idx, lang] of lang_li.entries())
        await languageWrite(lang, lang_built_li[idx], assets_pair)
    }
    await indexWrite(title_li, assets_pair)
    if (s3) {
      await publicFiles(conf, pages)
      put(pages, BOOT_KEY, bootCode(conf, assets_pair))
    } else await publicCopy(conf)

    if (!s3) write(join(conf.out_dir, '.nojekyll'), '')
    // Save extensionless MIME lookup for local preview (outside publish dir)
    if (!s3 && !customEmit && mime_record_li.length > 0) {
      write(join(abs_cache, 'mime.json'), JSON.stringify(mime_record_li))
    }
  }

  const [emit_cnt, dedup_cnt] = emitStats(),
    out_res = {
      mode,
      ...(s3
        ? { s3: [assets, pages] }
        : { out_dir: conf.out_dir, cdn_out_dir: conf.cdn_out_dir }),
      comp_li: comp_li.map((c) => c.name),
      lang_li,
      route_li: page_li.map((p) => p.out),
      lang_hash_li: hash_li.map((key, i) => [key, pack_li[i]]),
      pfx_li,
      font_math_key,
      emit_cnt,
      dedup_cnt,
      page_count: page_li.length,
      any_math,
      favicon_generated
    }

  if (hooks) await conf.publish?.(assets, pages)

  if (preview) {
    const host = host_opt ?? conf.preview_host,
      mime_map = new Map(mime_record_li),
      server = s3
        ? previewMemory(
            out_res.s3,
            pfx_li[PFX_DATA],
            host,
            port_opt ?? conf.preview_port
          )
        : previewServe(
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
      setProgress: (progress) => update({ progress }),
      setTran: (tran) => update({ tran }),
      setS3Hooks: (s3_hooks) => update({ s3_hooks }),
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
