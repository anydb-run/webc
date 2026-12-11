import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { BACK_ALL, BACK_MOB, BACK_NONE, tIdxOf } from '../../../site/proto.js'
import { isArr } from '@webc.site/compile/type.js'
import {
  DEFAULT_CDN_OUT,
  DEFAULT_CDN_PREFIX,
  DEFAULT_CONF,
  DEFAULT_DOC_COMP_LI,
  DEFAULT_FROM,
  DEFAULT_OUT,
  DEFAULT_UI_DIR,
  ERR_SITE_CONF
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

// Load and normalize site.nt configuration with optional CLI overrides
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
  suffix = undefined
} = {}) => {
  const abs_cwd = resolve(cwd),
    conf_path = confPathResolve(abs_cwd, conf, site_dir)
  if (!existsSync(conf_path)) throw [ERR_SITE_CONF, conf_path]

  const raw = ntLoad(await read(conf_path))
  if (raw?.constructor !== Object) {
    throw [ERR_SITE_CONF, conf_path, 'invalid root object']
  }

  const base_site = dirname(conf_path),
    from = from_lang || raw.from || DEFAULT_FROM,
    eff_ext = ext !== undefined ? String(ext) : String(raw.ext ?? ''),
    fav_raw = raw.favicon || {},
    math_raw = raw.math || {},
    md_raw = raw.md || {},
    cdn_raw = raw.cdn && typeof raw.cdn === 'object' ? raw.cdn : {},
    nf_raw = raw.not_found || null,
    pug_dir = resolveUnder(base_site, raw.pug, 'pug'),
    view_dir = resolveUnder(base_site, raw.view, 'view'),
    entry_dir = resolveUnder(base_site, raw.entry, 'entry'),
    out_rel = out || String(raw.out || DEFAULT_OUT),
    out_dir = resolve(abs_cwd, out_rel),
    base_pfx = pfxNorm(
      cdn_prefix !== undefined
        ? cdn_prefix
        : (cdn_raw.prefix ?? DEFAULT_CDN_PREFIX)
    ),
    cdn_pfx_li = [
      pfxNorm(cdn_raw.asset ?? base_pfx),
      pfxNorm(cdn_raw.data ?? base_pfx),
      pfxNorm(cdn_raw.i18n ?? base_pfx),
      pfxNorm(cdn_raw.font ?? base_pfx)
    ],
    cdn_out_rel =
      cdn_out ||
      (out ? join(out_rel, 'a') : String(cdn_raw.out || DEFAULT_CDN_OUT)),
    cdn_suffix =
      suffix !== undefined
        ? suffix
        : cdn_raw.suffix !== undefined && cdn_raw.suffix !== null
          ? String(cdn_raw.suffix)
          : undefined,
    not_found_view =
      nf_raw && typeof nf_raw === 'object'
        ? String(nf_raw.view || 'http404')
        : existsSync(join(pug_dir, '404.pug'))
          ? 'http404'
          : '',
    // Nav items as flat tuples: [t_idx, out, match]
    nav_li = toArr(raw.nav)
      .filter((it) => it && typeof it === 'object')
      .map((it) => [
        tIdxOf(String(it.key || '')),
        navOutNorm(it.href),
        String(it.match || '')
      ]),
    // Deduplicated back-slot table indexed by back_id (0 = no back button): [[mode, out, t_idx], ...]
    back_li = [[BACK_NONE, '', -1]],
    backIdRegister = (raw_back) => {
      if (!raw_back || typeof raw_back !== 'object') return 0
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
      .filter((r) => r && typeof r === 'object')
      .map((r) => ({
        src: String(r.src || ''),
        ignore: toArr(r.ignore).map(String),
        out: String(r.out || ''),
        view: String(r.view || 'doc'),
        rss: r.rss === true || r.rss === 'true' ? 'true' : String(r.rss || ''),
        back_id: backIdRegister(r.back),
        href_base: String(r.href_base || ''),
        dir_base: String(r.dir_base || ''),
        img_base: String(r.img_base || ''),
        ext_blank:
          r.ext_blank === undefined
            ? undefined
            : r.ext_blank !== false && r.ext_blank !== 'false'
      }))

  return {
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
    url: String(raw.url || 'http://127.0.0.1:3000').replace(/\/+$/, ''),
    name: String(raw.name || 'WebC'),
    author: String(raw.author || ''),
    from,
    ext: eff_ext,
    public_dir: resolveUnder(base_site, raw.public, 'public'),
    pug_dir,
    view_dir,
    i18n_dir: resolveUnder(base_site, raw.i18n, 'i18n'),
    entry_dir,
    history_file: resolveUnder(base_site, raw.history, 'history.csv'),
    not_found_view,
    css_li: toArr(raw.css).map(String),
    math_font: String(math_raw.font || ''),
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
