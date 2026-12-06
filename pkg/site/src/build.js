import { copyFileSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import read from '@1-/read'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { posNorm } from '@webc.site/compile/fs.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { lsBuild } from './catalog.js'
import { confLoad } from './conf.js'
import { MIME_MAP } from './const.js'
import { siteEntriesPrep } from './entry.js'
import { faviconSync } from './favicon.js'
import { historySync } from './history.js'
import { notFoundHtml, redirectHtml } from './redirect.js'
import { siteRenderer } from './render.js'
import { routeScan } from './route.js'
import { rssBuild, rssPathOf } from './rss.js'
import { robotsEnsure, sitemapBuild } from './sitemap.js'
import { fileOf, stubFileOf } from './url.js'

const copyPublicDir = (public_dir, out_dir) => {
    if (!existsSync(public_dir)) return
    for (const src of walkFiles(public_dir)) {
      const rel = posNorm(relative(public_dir, src))
      if (rel === '.favicon.hash' || rel.endsWith('/.favicon.hash')) continue
      const dst = join(out_dir, rel)
      mkdirSync(dirname(dst), { recursive: true })
      copyFileSync(src, dst)
    }
  },
  copyMathFont = (ui_root, out_dir) => {
    const local_font = join(ui_root, 'math', 'font', 'math.woff2'),
      src = existsSync(local_font)
        ? local_font
        : resolve(import.meta.dirname, '../../../ui/math/font/math.woff2'),
      dst = join(out_dir, 'font', 'math.woff2')
    if (!existsSync(src)) return false
    mkdirSync(dirname(dst), { recursive: true })
    copyFileSync(src, dst)
    return true
  },
  collectHistoryInputs = async (page_li) => {
    const md_mod = await import(
        resolve(import.meta.dirname, '../../../ui/markdown/_.js')
      ),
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
  previewServe = (out_dir, host, port) =>
    Bun.serve({
      hostname: host,
      port,
      fetch(req) {
        const pathname = decodeURIComponent(new URL(req.url).pathname),
          rel = pathname.replace(/^\/+/, ''),
          cand_li = [
            rel ? resolve(out_dir, rel) : resolve(out_dir, 'index.html'),
            resolve(out_dir, rel, 'index.html'),
            ...(rel && !rel.endsWith('.html')
              ? [resolve(out_dir, rel + '.html')]
              : [])
          ]

        for (const cand of cand_li) {
          if (cand !== out_dir && !cand.startsWith(out_dir + '/')) continue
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

// Build complete static HTML + dynamic islands + RSS + sitemap + favicons site into dist/site
export default async ({
  cwd = process.cwd(),
  conf: conf_opt = '',
  site_dir = 'site',
  ui_dir = '',
  from_lang = '',
  out = '',
  ext = undefined,
  cache_dir: cache_opt = '',
  suffix = '.js',
  s3 = false,
  tran = false,
  preview = false,
  port = 4173,
  host = '127.0.0.1',
  s3Upload = null,
  dlCmd = null,
  pubCmd = null,
  tranCmd = null
} = {}) => {
  const conf = await confLoad({
    cwd,
    conf: conf_opt,
    site_dir,
    ui_dir,
    from_lang,
    out,
    ext
  })

  if (tran && tranCmd) {
    await tranCmd({
      cwd: conf.cwd,
      dir_li: [conf.ui_dir, conf.site_dir],
      from_lang: conf.from
    })
  }

  const fav_res = await faviconSync(conf)
  robotsEnsure(conf.public_dir, conf.url)

  const { lang_li, comp_li, page_li } = routeScan(conf),
    history_inputs = await collectHistoryInputs(page_li),
    history_map = await historySync(
      conf.history_file,
      history_inputs,
      conf.cwd
    ),
    abs_cache = cache_opt
      ? resolve(conf.cwd, cache_opt)
      : resolve(conf.cwd, '.cache', 'webc-site')

  const i18n_res = await compileNt({
      dir_li: [conf.ui_dir, conf.site_dir],
      cwd: conf.cwd,
      from_lang: conf.from,
      target: 'web',
      mode: 'prod',
      suffix,
      include_demo: true
    }),
    lang_map = {}

  if (s3 && s3Upload) {
    for (const asset of i18n_res.asset_li) {
      lang_map[asset.lang] = await s3Upload(asset.code, 'js', suffix)
    }
  } else {
    for (const asset of i18n_res.asset_li) {
      lang_map[asset.lang] = asset.filename
    }
  }

  const { catalog_file, entry_map, pkg_ver } = await siteEntriesPrep({
      conf,
      lang_li,
      cache_dir: abs_cache,
      lang_map,
      lang_base: s3 ? '' : '/i18n/',
      dev_watch: false
    }),
    rsbuild_config = await rsbuildConf({
      cwd: conf.cwd,
      target: 'web',
      entry: entry_map,
      dist_root: conf.out_rel,
      clean_dist: true,
      asset_prefix: '/',
      disable_html: true,
      emit_manifest: true,
      from_lang: conf.from,
      is_prod: true,
      manifest: i18n_res.manifest,
      extra_alias: { '@webc.site/catalog': catalog_file }
    }),
    rsbuild = await createRsbuild({ rsbuildConfig: rsbuild_config })

  await rsbuild.build()

  const mf_path = join(conf.out_dir, 'manifest.json'),
    mf_json = existsSync(mf_path) ? JSON.parse(await read(mf_path)) : {},
    assetByEntry = (name) => {
      const init = mf_json.entries?.[name]?.initial || {}
      return {
        js_li: init.js || [],
        css_li: init.css || []
      }
    }
  rmSync(mf_path, { force: true })

  if (!s3) {
    const i18n_dir = join(conf.out_dir, 'i18n')
    for (const asset of i18n_res.asset_li) {
      write(join(i18n_dir, asset.filename), asset.code)
    }
    write(
      join(i18n_dir, 'manifest.json'),
      JSON.stringify({ manifest: i18n_res.manifest, lang_map }, null, 2)
    )
  }

  const renderer = await siteRenderer(conf),
    ls_by_lang = new Map()
  for (const lang of lang_li) {
    const ls = await lsBuild(conf.ui_root, lang, conf.from)
    ls_by_lang.set(lang, ls)
    write(join(conf.out_dir, 'ls', lang + '.json'), JSON.stringify(ls))
  }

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

  let any_math = false
  const stub_title_map = new Map()

  for (const lang of lang_li) {
    const ls_li = ls_by_lang.get(lang) || [],
      rss_buckets = new Map()

    for (const page of page_li) {
      const rendered = await renderer.renderPage({
        page,
        lang,
        lang_li,
        comp_li,
        page_li,
        history_map,
        assets: assetByEntry(page.js),
        ls_li
      })
      if (rendered.has_math) any_math = true
      if (lang === conf.from) stub_title_map.set(page.out, rendered.title)

      write(join(conf.out_dir, fileOf(lang, page.out, conf.ext)), rendered.html)

      if (page.rss) {
        if (!rss_buckets.has(page.rss)) rss_buckets.set(page.rss, [])
        rss_buckets.get(page.rss).push({
          out: page.out,
          title: rendered.md_title || rendered.title,
          href: rendered.href,
          html: rendered.body_html,
          created: rendered.created
        })
      }
    }

    for (const [channel, item_li] of rss_buckets) {
      const rss_rel = rssPathOf(lang, channel).replace(/^\/+/, '')
      write(
        join(conf.out_dir, rss_rel),
        rssBuild({ conf, lang, channel, item_li })
      )
    }
  }

  if (any_math && !conf.math_font) {
    copyMathFont(conf.ui_root, conf.out_dir)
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

  write(join(conf.out_dir, '404.html'), notFoundHtml({ conf }))
  write(
    join(conf.out_dir, 'sitemap.xml'),
    sitemapBuild({ conf, lang_li, page_li, history_map })
  )
  copyPublicDir(conf.public_dir, conf.out_dir)

  const out_res = {
    out_dir: conf.out_dir,
    comp_li: comp_li.map((c) => c.name),
    lang_li,
    lang_map,
    page_count: page_li.length,
    any_math,
    favicon_generated: fav_res.generated
  }
  if (preview) {
    const server = previewServe(conf.out_dir, host, port),
      url = 'http://' + host + ':' + server.port + '/'
    GREEN(url)
    out_res.server = server
    out_res.url = url
  }
  return out_res
}
