import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { CODE } from '@i18n.site/lang/CODE.js'
import { DEFAULT_FROM } from '@webc.site/compile/const.js'
import ntRead from '@webc.site/compile/ntRead.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import { isArr, isObj, isStr } from '@webc.site/compile/type.js'
import {
  DEFAULT_CDN_PREFIX,
  DEFAULT_DOC_COMP_LI,
  DEFAULT_EXT_DIR,
  DEFAULT_MATH_FONT,
  DEFAULT_OUT,
  DEFAULT_UI_DIR,
  ERR_SITE_CONF,
  SITE_MODE_LI
} from './const.js'
import { boolOf, linkList, navParse, toArr, usesUi } from './nav.js'

const STYLE_PKG_PFX = '@webc.site/site/',
  pfxNorm = (p) => {
    const s = String(p ?? '').trim()
    if (!s) return ''
    return s.endsWith('/') ? s : s + '/'
  },
  stylePathOf = (base_site, raw_path) => {
    const s = String(raw_path)
    return s.startsWith(STYLE_PKG_PFX)
      ? join(import.meta.dirname, s.slice(STYLE_PKG_PFX.length))
      : resolve(base_site, s)
  },
  styleFiles = (dir, raw) =>
    toArr(raw.style).map((path) => stylePathOf(dir, path)),
  // Parse site.nt `lang:` block into [default_lang, lang_order_map]
  langConf = (raw_lang) => {
    if (raw_lang !== undefined && !isObj(raw_lang)) {
      throw new Error('Expected a mapping in site.nt lang')
    }
    const lang_obj = raw_lang || {},
      def = lang_obj.default === undefined ? 'en' : lang_obj.default
    if (!isStr(def) || !def || /\s/.test(def)) {
      throw new Error('Invalid site.nt lang.default: ' + def)
    }
    const order = new Map()
    if (lang_obj.order !== undefined) {
      if (!isArr(lang_obj.order)) {
        throw new Error('Expected a list in site.nt lang.order')
      }
      for (const code of lang_obj.order) {
        if (!isStr(code) || !code || /\s/.test(code)) {
          throw new Error(
            'Invalid language code in site.nt lang.order: ' + code
          )
        }
        if (order.has(code)) {
          throw new Error('Duplicate language in site.nt lang.order: ' + code)
        }
        order.set(code, order.size)
      }
    }
    for (const code of CODE) if (!order.has(code)) order.set(code, order.size)
    return [def, order]
  }

export const uiRoots = (
    cwd,
    ui_rel = DEFAULT_UI_DIR,
    ext_rel = DEFAULT_EXT_DIR
  ) => {
    const ui_root = resolve(cwd, ui_rel),
      ext_root = resolve(cwd, ext_rel),
      ext_has_i18n = existsSync(join(ext_root, '$i18n/_.js')),
      ui_has_i18n = existsSync(join(ui_root, '$i18n/_.js')),
      webc_ui_root = ext_has_i18n
        ? ext_root
        : ui_has_i18n
          ? ui_root
          : existsSync(ext_root)
            ? ext_root
            : ui_root,
      has_i18n = ext_has_i18n || ui_has_i18n
    return { ui_root, ext_root, webc_ui_root, has_i18n }
  },
  confPath = (cwd, conf, site_dir) =>
    resolve(cwd, conf || join(site_dir, 'site.nt')),
  confRead = (path) => {
    if (!existsSync(path))
      throw [ERR_SITE_CONF, path, 'missing site configuration']
    const raw = ntRead(path)
    if (!isObj(raw)) throw [ERR_SITE_CONF, path, 'invalid root object']
    return raw
  },
  // Synchronous tooling and the build read the same source and defaults.
  siteInputs = (site_dir) => {
    const file = join(site_dir, 'site.nt')
    if (!existsSync(file)) return [[], DEFAULT_EXT_DIR, DEFAULT_FROM, []]
    const raw = confRead(file),
      [, route_li] = navParse(raw, false),
      views = new Set(route_li.map((rule) => rule.view))
    if (boolOf(raw.not_found, true)) views.add('http404')
    return [
      [...views],
      raw.ext ?? DEFAULT_EXT_DIR,
      raw.from ?? DEFAULT_FROM,
      styleFiles(site_dir, raw)
    ]
  },
  siteUrl = (raw) =>
    String(raw.url || 'http://127.0.0.1:3000').replace(/\/+$/, ''),
  // Load site.nt, per-target settings and optional build-time JS hooks.
  confLoad = async ({
    cwd = process.cwd(),
    conf = '',
    source,
    site_dir = 'site',
    ui_dir = '',
    ext_dir = '',
    from_lang = '',
    out = '',
    cdn_out = '',
    cdn_prefix,
    suffix,
    mode = '',
    extensionless,
    importmap = true
  } = {}) => {
    const abs_cwd = resolve(cwd),
      conf_path = confPath(abs_cwd, conf, site_dir),
      raw = source ?? confRead(conf_path)

    if (mode && !SITE_MODE_LI.includes(mode))
      throw new Error('Invalid site mode: ' + mode)
    const base_site = dirname(conf_path),
      app = mode === 'app',
      s3 = mode === 's3',
      // Build-time hooks live in the fixed file `<site>/publish.js`
      hook_file = join(base_site, 'publish.js'),
      hooks =
        mode && existsSync(hook_file)
          ? (await import(hook_file)).default[mode]
          : undefined,
      publish = { ...raw[mode], ...hooks },
      imports = importmap ? (publish.importmap ?? {}) : {},
      url = siteUrl(raw),
      from = from_lang || raw.from || DEFAULT_FROM,
      ui_rel = ui_dir || DEFAULT_UI_DIR,
      ext_rel = ext_dir || String(raw.ext || DEFAULT_EXT_DIR),
      fav_raw = raw.favicon || {},
      math_raw = raw.math || {},
      md_raw = raw.md || {},
      // Fixed layout: pug/, i18n/, entry/, history.csv and logo.svg under the site dir, public/ under cwd
      pug_dir = join(base_site, 'pug'),
      public_dir = join(abs_cwd, 'public'),
      public_li = app ? [] : walkFiles(public_dir),
      worker_file = join(public_dir, 'S.js'),
      out_rel = join(out || raw.out || DEFAULT_OUT, mode),
      out_dir = resolve(abs_cwd, out_rel),
      base_pfx = pfxNorm(
        cdn_prefix ?? publish.prefix ?? (s3 ? '' : DEFAULT_CDN_PREFIX)
      ),
      page_asset_dir =
        base_pfx.startsWith('/') && !base_pfx.includes('..')
          ? base_pfx.slice(1, -1)
          : 'a',
      cdn_out_rel = cdn_out || publish.cdn_out || join(out_rel, page_asset_dir),
      bare = extensionless ?? boolOf(publish.extensionless, true),
      cdn_suffix = suffix ?? publish.suffix ?? (s3 && bare ? '' : undefined),
      not_found_view = boolOf(raw.not_found, true) ? 'http404' : '',
      [default_lang, lang_order] = langConf(raw.lang),
      [nav_li, route_li, back_li] = navParse(raw, app)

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

    const i18n_dir = join(base_site, 'i18n'),
      roots = uiRoots(abs_cwd, ui_rel, ext_rel)

    return {
      mode,
      tran: boolOf(raw.tran, false),
      preview_host: raw.preview?.host ?? '127.0.0.1',
      preview_port: Number(raw.preview?.port ?? 4173),
      imports,
      publish: s3 ? publish.publish : undefined,
      cwd: abs_cwd,
      conf_path,
      site_dir: base_site,
      ui_dir: ui_rel,
      ...roots,
      ext_dir: ext_rel,
      ...(!s3 && {
        out_dir,
        out_rel,
        cdn_out_dir: resolve(abs_cwd, cdn_out_rel),
        cdn_out_rel
      }),
      cdn_prefix: app ? '' : base_pfx,
      cdn_suffix,
      url,
      name: String(raw.name || 'WebC'),
      author: String(raw.author || ''),
      from,
      default_lang,
      lang_order,
      public_dir,
      public_li,
      worker_file: mode && public_li.includes(worker_file) ? worker_file : '',
      pug_dir,
      i18n_dir,
      entry_dir: join(base_site, 'entry'),
      history_file: join(base_site, 'history.csv'),
      not_found_view,
      // Global stylesheets merged in listed order, supporting local paths or @webc.site/site/*
      style_li: styleFiles(base_site, raw),
      css_li: app ? [] : toArr(raw.css).map(String),
      math_font: app ? '' : String(math_raw.font || DEFAULT_MATH_FONT),
      doc_comp: toArr(raw.doc_comp || DEFAULT_DOC_COMP_LI).map(String),
      md: {
        href_base: String(md_raw.href_base || ''),
        dir_base: String(md_raw.dir_base || ''),
        img_base: String(md_raw.img_base || ''),
        ext_blank: boolOf(md_raw.ext_blank, true)
      },
      favicon: {
        src: join(base_site, 'logo.svg'),
        bg: String(fav_raw.bg || '#ffffff'),
        pad: Number(fav_raw.pad ?? 12),
        name: String(fav_raw.name || raw.name || 'WebC'),
        short_name: String(fav_raw.short_name || raw.name || 'WebC'),
        theme: String(fav_raw.theme || '#0071e3')
      },
      link_li: linkList(raw.li),
      nav_li,
      back_li,
      use_ui: usesUi(route_li.map((r) => r.view)),
      route_li
    }
  }
