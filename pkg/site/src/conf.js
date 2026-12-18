import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { BACK_ALL, BACK_MOB, BACK_NONE, tIdxOf } from '../../../site/proto.js'
import { isArr, isObj } from '@webc.site/compile/type.js'
import {
  DEFAULT_CDN_PREFIX,
  DEFAULT_CONF,
  DEFAULT_DOC_COMP_LI,
  DEFAULT_FROM,
  DEFAULT_MATH_FONT,
  DEFAULT_OUT,
  DEFAULT_UI_DIR,
  ERR_SITE_CONF,
  SITE_MODE_LI
} from './const.js'

const toArr = (v) => (isArr(v) ? v : v ? [v] : []),
  resolveUnder = (base, rel, fallback) => resolve(base, rel || fallback),
  pfxNorm = (p) => {
    const s = String(p ?? '').trim()
    if (!s) return ''
    return s.endsWith('/') ? s : s + '/'
  },
  navOutNorm = (raw_href) => {
    const clean = String(raw_href || '/').replace(/^\/+/, '')
    if (!clean) return 'index'
    return clean.endsWith('/') ? clean + 'index' : clean
  },
  // Resolve site configuration file path (explicit --conf, <site_dir>/site.nt, or default)
  confPathResolve = (cwd = process.cwd(), conf_opt = '', site_dir = 'site') => {
    if (conf_opt) return resolve(cwd, conf_opt)
    const candidate = resolve(cwd, site_dir, 'site.nt')
    if (existsSync(candidate)) return candidate
    return resolve(cwd, DEFAULT_CONF)
  }

// Load site.nt, per-target settings and optional build-time JS hooks.
export const confLoad = async ({
  cwd = process.cwd(),
  conf = '',
  site_dir = 'site',
  ui_dir = '',
  from_lang = '',
  out = '',
  ext = undefined,
  cdn_out = '',
  cdn_prefix = undefined,
  suffix,
  mode = '',
  extensionless,
  importmap = true
} = {}) => {
  const abs_cwd = resolve(cwd),
    conf_path = confPathResolve(abs_cwd, conf, site_dir)
  if (!existsSync(conf_path)) throw [ERR_SITE_CONF, conf_path]

  const raw = ntLoad(await read(conf_path))
  if (!isObj(raw)) {
    throw [ERR_SITE_CONF, conf_path, 'invalid root object']
  }

  if (mode && !SITE_MODE_LI.includes(mode))
    throw new Error('Invalid site mode: ' + mode)
  const base_site = dirname(conf_path),
    app = mode === 'app',
    s3 = mode === 's3',
    hooks =
      mode && raw.publish
        ? (await import(resolve(base_site, raw.publish))).default[mode]
        : undefined,
    publish = { ...raw[mode], ...hooks },
    imports = importmap ? (publish.importmap ?? {}) : {},
    url = String(raw.url || 'http://127.0.0.1:3000').replace(/\/+$/, ''),
    from = from_lang || raw.from || DEFAULT_FROM,
    eff_ext = app ? '' : String(ext ?? publish.ext ?? raw.ext ?? ''),
    fav_raw = raw.favicon || {},
    math_raw = raw.math || {},
    md_raw = raw.md || {},
    cdn_raw = isObj(raw.cdn) ? raw.cdn : {},
    nf_raw = raw.not_found || null,
    pug_dir = resolveUnder(base_site, raw.pug, 'pug'),
    view_dir = resolveUnder(base_site, raw.view, 'view'),
    entry_dir = resolveUnder(base_site, raw.entry, 'entry'),
    public_dir = resolveUnder(abs_cwd, raw.public, 'public'),
    worker_file = join(public_dir, 'S.js'),
    mode_dir = join(out || raw.out || DEFAULT_OUT, mode),
    out_rel = s3 ? join(mode_dir, 'www') : mode_dir,
    out_dir = resolve(abs_cwd, out_rel),
    base_pfx = pfxNorm(
      cdn_prefix ??
        publish.prefix ??
        (s3 ? '' : (cdn_raw.prefix ?? DEFAULT_CDN_PREFIX))
    ),
    cdn_pfx_li = ['asset', 'data', 'i18n', 'font'].map((key) =>
      app
        ? ''
        : s3 || cdn_prefix !== undefined
          ? base_pfx
          : pfxNorm(cdn_raw[key] ?? base_pfx)
    ),
    page_asset_dir =
      base_pfx.startsWith('/') && !base_pfx.includes('..')
        ? base_pfx.slice(1, -1)
        : 'a',
    cdn_out_rel =
      cdn_out ||
      publish.cdn_out ||
      (s3 ? join(mode_dir, 'assets') : join(out_rel, page_asset_dir)),
    bare = extensionless ?? String(publish.extensionless ?? true) === 'true',
    cdn_suffix =
      suffix ??
      publish.suffix ??
      (s3 ? (bare ? '' : undefined) : cdn_raw.suffix),
    not_found_view = isObj(nf_raw)
      ? String(nf_raw.view || 'http404')
      : existsSync(join(pug_dir, '404.pug'))
        ? 'http404'
        : '',
    // Nav items as flat tuples: [t_idx, out, match]
    nav_li = toArr(raw.nav)
      .filter(isObj)
      .map((it) => [
        tIdxOf(String(it.key || '')),
        navOutNorm(it.href),
        String(it.match || '')
      ]),
    // Deduplicated back-slot table indexed by back_id (0 = no back button): [[mode, out, t_idx], ...]
    back_li = [[BACK_NONE, '', -1]],
    backIdRegister = (raw_back) => {
      if (!isObj(raw_back)) return 0
      const mode_str = String(raw_back.mode || 'all').trim(),
        mode = mode_str === 'mob' ? BACK_MOB : BACK_ALL,
        out = navOutNorm(raw_back.out || '/'),
        label_idx = tIdxOf(String(raw_back.label || ''))
      for (let i = 1; i < back_li.length; ++i) {
        const b = back_li[i]
        if (b[0] === mode && b[1] === out && b[2] === label_idx) return i
      }
      back_li.push([mode, out, label_idx])
      return back_li.length - 1
    },
    route_li = toArr(raw.route)
      .filter(isObj)
      .map((r) => ({
        src: String(r.src || ''),
        ignore: toArr(r.ignore).map(String),
        out: String(r.out || ''),
        view: String(r.view || 'doc'),
        rss: app
          ? ''
          : r.rss === true || r.rss === 'true'
            ? 'true'
            : String(r.rss || ''),
        back_id: backIdRegister(r.back),
        href_base: String(r.href_base || ''),
        dir_base: String(r.dir_base || ''),
        img_base: String(r.img_base || ''),
        ext_blank:
          r.ext_blank === undefined
            ? undefined
            : r.ext_blank !== false && r.ext_blank !== 'false'
      }))

  if (app && Object.keys(imports).length)
    throw new Error('App dependencies must be bundled')
  if (
    s3 &&
    (!/^https?:\/\//.test(base_pfx) ||
      new URL(base_pfx).origin === new URL(url).origin)
  ) {
    throw new Error('Set s3.prefix in site.nt to a separate asset origin')
  }
  for (const [name, target] of Object.entries(imports)) {
    if (!name || !target || (name.endsWith('/') && !target.endsWith('/'))) {
      throw new Error('Invalid import map entry: ' + name)
    }
  }

  return {
    mode,
    tran: raw.tran === 'true',
    preview_host: raw.preview?.host ?? '127.0.0.1',
    preview_port: Number(raw.preview?.port ?? 4173),
    imports,
    upload: s3 ? publish.upload : undefined,
    cwd: abs_cwd,
    conf_path,
    site_dir: base_site,
    ui_dir: ui_dir || String(raw.ui_dir || DEFAULT_UI_DIR),
    ui_root: resolve(abs_cwd, ui_dir || String(raw.ui_dir || DEFAULT_UI_DIR)),
    out_dir,
    out_rel,
    cdn_out_dir: resolve(abs_cwd, cdn_out_rel),
    cdn_out_rel,
    cdn_pfx_li,
    cdn_suffix,
    url,
    name: String(raw.name || 'WebC'),
    author: String(raw.author || ''),
    from,
    ext: eff_ext,
    public_dir,
    worker_file: mode && !app && existsSync(worker_file) ? worker_file : '',
    pug_dir,
    view_dir,
    i18n_dir: resolveUnder(base_site, raw.i18n, 'i18n'),
    entry_dir,
    history_file: resolveUnder(base_site, raw.history, 'history.csv'),
    not_found_view,
    css_li: app ? [] : toArr(raw.css).map(String),
    math_font: app ? '' : String(math_raw.font || DEFAULT_MATH_FONT),
    doc_comp: toArr(raw.doc_comp || DEFAULT_DOC_COMP_LI).map(String),
    md: {
      href_base: String(md_raw.href_base || ''),
      dir_base: String(md_raw.dir_base || ''),
      img_base: String(md_raw.img_base || ''),
      ext_blank: md_raw.ext_blank !== false && md_raw.ext_blank !== 'false'
    },
    favicon: {
      src: resolveUnder(base_site, fav_raw.src, 'logo.svg'),
      bg: String(fav_raw.bg || '#ffffff'),
      pad: Number(fav_raw.pad ?? 12),
      name: String(fav_raw.name || raw.name || 'WebC'),
      short_name: String(fav_raw.short_name || raw.name || 'WebC'),
      theme: String(fav_raw.theme || '#0071e3')
    },
    nav_li,
    back_li,
    route_li
  }
}
