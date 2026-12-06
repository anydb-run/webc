import { copyFileSync, existsSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import read from '@1-/read'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { compileNt } from '@webc.site/compile/nt.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import {
  DEFAULT_SITE,
  catalogCodeGen,
  docRead,
  lsBuild,
  pluginSite,
  siteCompScan,
  siteLangScan
} from '@webc.site/rsbuild/site.js'
import {
  DEFAULT_FROM,
  DEFAULT_PKG,
  DEFAULT_SUFFIX,
  DEFAULT_UI_DIR,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { htmlTpl } from '../lib/tpl.js'
import s3Upload from '../s3.js'
import dlCmd from './dl.js'
import pubCmd from './pub.js'
import tranCmd from './tran.js'

const DEFAULT_SITE_OUT = 'dist/site',
  MIME_MAP = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.svg': 'image/svg+xml'
  },
  STATIC_PREFIX_LI = ['/doc/', '/ls/', '/i18n/', '/static/', '/c/'],
  isStaticReq = (pathname) =>
    STATIC_PREFIX_LI.some((prefix) => pathname.startsWith(prefix)),
  pkgVerRead = async (base_dir) => {
    const pkg_path = join(base_dir, 'package.json')
    if (!existsSync(pkg_path)) return '0.1.0'
    return JSON.parse(await read(pkg_path)).version || '0.1.0'
  },
  sitePrep = async (base_dir, ui_dir, site_dir, from_lang, cache_dir = '') => {
    const ui_root = resolve(base_dir, ui_dir),
      site_root = resolve(base_dir, site_dir),
      site_entry = join(site_root, '_.js')
    if (!existsSync(site_entry)) throw [ERR_COMP_NOT_FOUND, site_entry]

    const abs_cache = cache_dir
        ? resolve(base_dir, cache_dir)
        : resolve(base_dir, '.cache', 'webc-site'),
      catalog_file = join(abs_cache, 'catalog.js'),
      html_file = join(abs_cache, 'index.html'),
      lang_li = siteLangScan(ui_root, site_root, from_lang),
      pkg_ver = await pkgVerRead(base_dir)

    write(
      catalog_file,
      catalogCodeGen(ui_root, site_root, from_lang, DEFAULT_PKG, pkg_ver)
    )
    write(html_file, htmlTpl('WebC'))
    return {
      ui_root,
      site_root,
      site_entry,
      cache_dir: abs_cache,
      catalog_file,
      html_file,
      lang_li,
      pkg_ver
    }
  },
  previewServe = (out_dir, host, port) =>
    Bun.serve({
      hostname: host,
      port,
      fetch(req) {
        const pathname = new URL(req.url).pathname,
          rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, ''),
          file_path = resolve(out_dir, rel)

        if (file_path !== out_dir && !file_path.startsWith(out_dir + '/')) {
          return new Response('Forbidden', { status: 403 })
        }
        if (existsSync(file_path) && !statSync(file_path).isDirectory()) {
          const type =
            MIME_MAP[extname(file_path)] ?? 'application/octet-stream'
          return new Response(Bun.file(file_path), {
            headers: { 'Content-Type': type }
          })
        }
        if (isStaticReq(pathname)) {
          return new Response('Not Found', { status: 404 })
        }
        return new Response(Bun.file(join(out_dir, 'index.html')), {
          headers: { 'Content-Type': MIME_MAP['.html'] }
        })
      }
    })

// Start dev server for full component showcase site
export const siteDev = async ({
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  site_dir = DEFAULT_SITE,
  from_lang = DEFAULT_FROM,
  cache_dir: cache_opt = '',
  port = 3000,
  host = '127.0.0.1'
} = {}) => {
  const base_dir = resolve(cwd),
    { site_entry, cache_dir, catalog_file, html_file, lang_li } =
      await sitePrep(base_dir, ui_dir, site_dir, from_lang, cache_opt),
    entry_wrap = join(cache_dir, 'entry-dev.js'),
    entry_code =
      "import { i18nDevDrop, langConf } from '@webc.site/i18n'\n" +
      'import mount from ' +
      JSON.stringify(site_entry) +
      '\n\n' +
      'langConf({ lang_li: ' +
      JSON.stringify(lang_li) +
      ', lang: ' +
      JSON.stringify(from_lang) +
      ' })\n' +
      "if (typeof globalThis.EventSource === 'function') {\n" +
      "  new globalThis.EventSource('/_i18n_watch').onmessage = ({ data }) => {\n" +
      '    if (data) i18nDevDrop(data)\n' +
      '  }\n' +
      '}\n' +
      'mount(document.body)\n'

  write(entry_wrap, entry_code)

  const web_conf = await rsbuildConf({
    cwd: base_dir,
    target: 'web',
    entry: { index: entry_wrap },
    html_template: html_file,
    from_lang,
    is_prod: false,
    asset_prefix: '/',
    extra_plugins: [pluginSite({ cwd: base_dir, ui_dir, from_lang })],
    extra_alias: { '@webc.site/catalog': catalog_file }
  })
  web_conf.server = { port, host, historyApiFallback: true, printUrls: false }

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web = await web_rsbuild.startDevServer(),
    url = web.urls[0] ?? 'http://' + host + ':' + web.port + '/'
  GREEN(url)
  return { web, url }
}

// Build standalone publishable showcase site (and optional local preview server)
export default async ({
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  site_dir = DEFAULT_SITE,
  from_lang = DEFAULT_FROM,
  out = DEFAULT_SITE_OUT,
  cache_dir: cache_opt = '',
  suffix = DEFAULT_SUFFIX,
  s3 = false,
  tran = false,
  preview = false,
  port = 4173,
  host = '127.0.0.1'
} = {}) => {
  const base_dir = resolve(cwd),
    out_dir = resolve(base_dir, out)
  if (tran) {
    await tranCmd({ cwd: base_dir, dir_li: [ui_dir, site_dir], from_lang })
  }
  const {
      ui_root,
      site_entry,
      cache_dir,
      catalog_file,
      html_file,
      lang_li,
      pkg_ver
    } = await sitePrep(base_dir, ui_dir, site_dir, from_lang, cache_opt),
    i18n_res = await compileNt({
      dir_li: [ui_dir, site_dir],
      cwd: base_dir,
      from_lang,
      target: 'web',
      mode: 'prod',
      suffix,
      include_demo: true
    }),
    lang_map = {}

  if (s3) {
    for (const asset of i18n_res.asset_li) {
      lang_map[asset.lang] = await s3Upload(asset.code, 'js', suffix)
    }
  } else {
    for (const asset of i18n_res.asset_li) {
      lang_map[asset.lang] = asset.filename
    }
  }

  const entry_wrap = join(cache_dir, 'entry-prod.js'),
    entry_code =
      "import { langConf } from '@webc.site/i18n'\n" +
      'import mount from ' +
      JSON.stringify(site_entry) +
      '\n\n' +
      'langConf({ lang_li: ' +
      JSON.stringify(lang_li) +
      ', lang: ' +
      JSON.stringify(from_lang) +
      ', lang_map: ' +
      JSON.stringify(lang_map) +
      ', base: ' +
      JSON.stringify(s3 ? '' : '/i18n/') +
      ' })\n' +
      'mount(document.body)\n'

  write(entry_wrap, entry_code)

  const rsbuild_config = await rsbuildConf({
      cwd: base_dir,
      target: 'web',
      entry: { index: entry_wrap },
      html_template: html_file,
      dist_root: out,
      clean_dist: true,
      asset_prefix: '/',
      from_lang,
      is_prod: true,
      manifest: i18n_res.manifest,
      extra_alias: { '@webc.site/catalog': catalog_file }
    }),
    rsbuild = await createRsbuild({ rsbuildConfig: rsbuild_config })

  await rsbuild.build()

  if (!s3) {
    const i18n_dir = join(out_dir, 'i18n')
    for (const asset of i18n_res.asset_li) {
      write(join(i18n_dir, asset.filename), asset.code)
    }
    write(
      join(i18n_dir, 'manifest.json'),
      JSON.stringify({ manifest: i18n_res.manifest, lang_map }, null, 2)
    )
  }

  const index_html = join(out_dir, 'index.html')
  if (existsSync(index_html)) {
    copyFileSync(index_html, join(out_dir, '404.html'))
  }

  const comp_li = siteCompScan(ui_root)
  for (const lang of lang_li) {
    const list = await lsBuild(ui_root, lang, from_lang)
    write(join(out_dir, 'ls', lang + '.json'), JSON.stringify(list))
    for (const comp of comp_li) {
      const md = await docRead(comp.dir, lang, from_lang)
      if (md) write(join(out_dir, 'doc', comp.name, lang + '.md'), md)
    }
  }

  const dl_res = await dlCmd({
    ui_dir,
    cwd: base_dir,
    from_lang,
    out: join(cache_dir, 'dl')
  })
  await pubCmd({
    dl_dir: dl_res.out_dir,
    cwd: base_dir,
    out: join(out_dir, 'c'),
    version: pkg_ver
  })

  const out_res = {
    out_dir,
    comp_li: comp_li.map((c) => c.name),
    lang_li,
    lang_map
  }
  if (preview) {
    const server = previewServe(out_dir, host, port),
      url = 'http://' + host + ':' + server.port + '/'
    GREEN(url)
    out_res.server = server
    out_res.url = url
  }
  return out_res
}
