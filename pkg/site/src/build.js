import outputStage from '@webc.site/compile/output.js'
import { join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import write from '@3-/write'
import jobNew from '@webc.site/compile/job.js'
import { diskEmitMake, emitLimit, emitNew } from './asset.js'
import browserBuild, { appScript } from './browser.js'
import { bundleEmit } from './bundle.js'
import { confLoad, confPath, confRead, siteUrl } from './conf.js'
import { DEFAULT_CACHE_REL } from './const.js'
import { appEntryPrep, prodEntryPrep } from './entry.js'
import { siteSources } from './gen.js'
import { historyLoad } from './history.js'
import outputNew, { stageOutput } from './output.js'
import { langCompile, langEmit, packEmit } from './pack.js'
import previewServe from './preview.js'
import { docTitleMap } from './docPath.js'
import { FLAG_MATH, P_FLAGS, P_TITLE, SIDE_DOC } from './proto.js'
import { PB_PAGE, siteRenderer } from './render.js'
import { routeScan } from './route.js'
import { memoryEmit, previewMemory } from './s3.js'

const translationWarn = (warning, lang_li) => {
  const enabled = new Set(lang_li),
    line_li = [...warning]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([path, langs]) => {
        const except =
            langs.size > 8 &&
            langs.size * 2 > enabled.size &&
            langs.isSubsetOf(enabled),
          list = except ? enabled.difference(langs) : langs,
          detail = [...list].sort().join(', ')
        return (
          '⚠️ ' +
          path +
          ' missing translations: ' +
          (except ? (detail ? 'all except ' + detail : 'all') : detail)
        )
      })
  console.warn(line_li.join('\n'))
}

// Build content-addressed flat-hash CDN assets + isomorphic static HTML site
const build = async ({
  cache_dir: cache_opt,
  emit: customEmit,
  concurrency = 16,
  tran,
  write_history = true,
  s3_hooks = true,
  fallback = false,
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
    assets = s3 ? new Map() : null,
    pages = s3 ? new Map() : null

  if (s3 && preview) conf.cdn_prefix = '/_assets/'
  if (tran ?? (!s3 && conf.tran)) await translate?.(conf)

  progress?.('扫描路由与翻译')
  const cache_root = resolve(conf.cwd, cache_opt || DEFAULT_CACHE_REL),
    warning = fallback ? new Map() : null,
    missing =
      warning &&
      ((path, lang) =>
        warning.getOrInsertComputed(path, () => new Set()).add(lang)),
    route = routeScan(conf, missing),
    { lang_li, comp_li, page_li } = route
  progress?.('编译语言包', lang_li.length)
  const dict_map = new Map(),
    [[manifest, asset_li, demo], [history_map, historySave]] =
      await Promise.all([
        langCompile(conf, route, dict_map, missing),
        historyLoad(
          conf.history_file,
          !s3 && write_history ? page_li : null,
          conf.cwd
        )
      ]),
    abs_cache = join(cache_root, mode),
    { cdn_prefix } = conf,
    suffix = { all: conf.cdn_suffix, ...extensions },
    mime_map = preview && !s3 ? new Map() : null

  if (warning?.size) translationWarn(warning, lang_li)
  using stage = outputStage()
  const { out_dir, cdn_out_dir } = conf
  if (!s3) stageOutput(conf, stage, !app && !customEmit)

  const custom = customEmit && emitLimit(customEmit, concurrency),
    save = s3
      ? memoryEmit(assets, cdn_prefix, custom)
      : custom || diskEmitMake(conf.cdn_out_dir, mime_map),
    [emit, emitStats] = emitNew(save, suffix),
    [hash_li, demo_manifest] = app
      ? [[], {}]
      : await langEmit(conf, asset_li, demo, emit)

  const [[, , languageBuild], renderer, appHtml] = await siteRenderer(
      conf,
      route,
      history_map,
      emit,
      dict_map.get(conf.site_dir)?.lang_map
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
      lang_built_li.push(JSON.stringify([side_li, tuple_li]))
      continue
    }
    if (lang === conf.default_lang)
      title_li = tuple_li.map((tuple) => tuple[P_TITLE])
    const titles = docTitleMap(side_li[SIDE_DOC]),
      search_title_li = built_li.map(([, , doc]) => {
        if (!doc) return null
        return titles.get(doc.out) === doc.title ? '' : doc.title
      })
    pack_li.push(await packEmit(side_li, tuple_li, emit, search_title_li))
    // A fixed entry lets S3 release each language before bundling the next.
    if (s3) await languageWrite(lang, built_li)
    else lang_built_li.push(built_li)
  }

  // Use configured math CSS URL when any page contains formulas
  const font_math_key = any_math ? conf.math_font : ''

  // Build the browser entry after all language packs have their final keys.
  progress?.('打包脚本与样式')
  const source = siteSources(conf, route, dict_map.get(conf.site_dir)?.keys),
    entrySave = (path, code) => {
      source[path] = code
    },
    [entry, version] = app
      ? await appEntryPrep(conf, route, abs_cache, asset_li, entrySave)
      : await prodEntryPrep(
          conf,
          route,
          abs_cache,
          hash_li,
          pack_li,
          font_math_key,
          entrySave
        ),
    [files, initial] = await browserBuild(
      conf,
      abs_cache,
      entry,
      source,
      manifest,
      demo_manifest,
      suffix
    )

  if (app) {
    write(join(conf.out_dir, 'app.js'), appScript(files, lang_built_li))
    write(join(conf.out_dir, 'index.html'), await appHtml(any_math))
  } else {
    progress?.(s3 ? '生成启动脚本与站点地图' : '生成 HTML 与站点地图')
    const [js_li, css_li, , views] = await bundleEmit(
        files,
        initial,
        emit,
        cdn_prefix
      ),
      assets_pair = [js_li, css_li, views]
    if (!s3) {
      if (comp_li.length) await publish?.(conf, comp_li, version, dict_map)
      for (const [idx, lang] of lang_li.entries())
        await languageWrite(lang, lang_built_li[idx], assets_pair)
    }
    await indexWrite(title_li, assets_pair)
  }

  stage.commit()
  historySave?.()
  const [emit_cnt, dedup_cnt] = emitStats(),
    out_res = {
      mode,
      ...(s3 ? { s3: [assets, pages] } : { out_dir, cdn_out_dir }),
      comp_li: comp_li.map((c) => c.name),
      lang_li,
      route_li: page_li.map((p) => p.out),
      lang_hash_li: hash_li.map((key, i) => [key, pack_li[i]]),
      cdn_prefix,
      font_math_key,
      emit_cnt,
      dedup_cnt,
      page_count: page_li.length,
      any_math
    }

  if (s3 && s3_hooks && !preview) await conf.publish?.(assets, pages)

  if (preview) {
    const host = host_opt ?? conf.preview_host,
      port = port_opt ?? conf.preview_port,
      server = s3
        ? previewMemory(out_res.s3, cdn_prefix, host, port)
        : previewServe(out_dir, cdn_out_dir, cdn_prefix, mime_map, host, port),
      url = 'http://' + host + ':' + server.port + '/'
    GREEN(url)
    out_res.server = server
    out_res.url = url
  }

  return out_res
}

// Resolve the deployment target and compile from the same site.nt snapshot.
export const release = (cwd) => {
  const source = confRead(confPath(cwd, '', 'site'))
  return [
    siteUrl(source),
    async (cdn_prefix, progress) => {
      const { s3, lang_li } = await build({
        cwd,
        source,
        mode: 's3',
        cdn_prefix,
        progress,
        s3_hooks: false,
        fallback: true
      })
      return [...s3, lang_li]
    },
    source.s3?.prefix
  ]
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
