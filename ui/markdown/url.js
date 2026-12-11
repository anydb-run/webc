import {
  MD_BREAKS,
  MD_ENSURE_FONT,
  MD_EXT_BLANK,
  MD_FONT_URL,
  MD_HEADING_IDS,
  MD_HREF_PREFIX,
  MD_HREF_RESOLVE,
  MD_MATH_RENDER,
  MD_SRC_PREFIX,
  MD_STRIP_H1
} from './const.js'

const hasUrlScheme = (href = '') => {
  for (let i = 0; i < href.length; ++i) {
    const ch = href[i]
    if (ch === ':') return i > 0
    if (ch === '/' || ch === '?' || ch === '#') return false
    const ok =
      (ch >= 'a' && ch <= 'z') ||
      (ch >= 'A' && ch <= 'Z') ||
      (i > 0 &&
        ((ch >= '0' && ch <= '9') || ch === '+' || ch === '-' || ch === '.'))
    if (!ok) return false
  }
  return false
}

// Resolve one raw URL with an optional prefix and custom resolver
const resolveOne = (raw, prefix, hrefResolve, is_img) => {
  if (!raw) return ''
  if (typeof hrefResolve === 'function') {
    const custom = hrefResolve(raw, is_img)
    if (typeof custom === 'string' && custom) return custom
  }
  return prefix ? urlResolve(prefix, raw) : raw
}

// Pure character-based URL classification, relative-path resolver, and [[KEY, val]] config parser (zero regex)
export const isExtUrl = (href = '') =>
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('//'),
  isRelUrl = (href = '') => {
    if (!href) return false
    const c0 = href[0]
    if (c0 === '#' || c0 === '/') return false
    return !hasUrlScheme(href)
  },
  splitQueryHash = (url = '') => {
    const q_pos = url.indexOf('?'),
      h_pos = url.indexOf('#')
    let cut = -1
    if (q_pos !== -1 && h_pos !== -1) cut = Math.min(q_pos, h_pos)
    else if (q_pos !== -1) cut = q_pos
    else if (h_pos !== -1) cut = h_pos
    return cut === -1 ? [url, ''] : [url.slice(0, cut), url.slice(cut)]
  },
  urlResolve = (prefix = '', href = '') => {
    if (!href || !prefix || !isRelUrl(href)) return href
    const [rel_path, tail] = splitQueryHash(href),
      [base_raw, base_tail] = splitQueryHash(prefix),
      p_norm = base_raw.endsWith('/') ? base_raw : base_raw + '/',
      scheme_end = p_norm.indexOf('://'),
      host_start =
        scheme_end !== -1 ? scheme_end + 3 : p_norm.startsWith('//') ? 2 : -1
    let head = '',
      path_part = p_norm
    if (host_start !== -1) {
      const host_slash = p_norm.indexOf('/', host_start)
      if (host_slash === -1) {
        head = p_norm.slice(0, -1)
        path_part = '/'
      } else {
        head = p_norm.slice(0, host_slash)
        path_part = p_norm.slice(host_slash)
      }
    }
    const base_is_abs = path_part.startsWith('/'),
      seg_li = path_part.split('/').filter(Boolean),
      out_li = [...seg_li]
    for (const seg of rel_path.split('/')) {
      if (!seg || seg === '.') continue
      if (seg === '..') {
        if (out_li.length > 0 && out_li.at(-1) !== '..') out_li.pop()
        else if (!head && !base_is_abs) out_li.push('..')
      } else {
        out_li.push(seg)
      }
    }
    const trailing =
        !rel_path ||
        rel_path.endsWith('/') ||
        rel_path.endsWith('/.') ||
        rel_path === '.'
          ? '/'
          : '',
      joined = (base_is_abs ? '/' : '') + out_li.join('/') + trailing,
      norm = trailing && joined === '//' ? '/' : joined
    return head + norm + (tail || base_tail)
  },
  resolveHref = (raw = '', href_prefix = '', hrefResolve = null) =>
    resolveOne(raw, href_prefix, hrefResolve, false),
  resolveImg = (
    raw = '',
    href_prefix = '',
    src_prefix = '',
    hrefResolve = null
  ) => resolveOne(raw, src_prefix || href_prefix, hrefResolve, true),
  mdConf = (conf_li = []) => {
    let breaks = true,
      strip_h1 = false,
      heading_ids = true,
      ext_blank = true,
      href_prefix = '',
      src_prefix = '',
      hrefResolve = null,
      mathRender = null,
      ensure_font = true,
      font_url = ''
    for (const [k, v] of conf_li) {
      if (k === MD_BREAKS) breaks = Boolean(v)
      else if (k === MD_STRIP_H1) strip_h1 = Boolean(v)
      else if (k === MD_HEADING_IDS) heading_ids = Boolean(v)
      else if (k === MD_EXT_BLANK) ext_blank = Boolean(v)
      else if (k === MD_HREF_PREFIX) href_prefix = String(v || '')
      else if (k === MD_SRC_PREFIX) src_prefix = String(v || '')
      else if (k === MD_HREF_RESOLVE) hrefResolve = v || null
      else if (k === MD_MATH_RENDER) mathRender = v || null
      else if (k === MD_ENSURE_FONT) ensure_font = Boolean(v)
      else if (k === MD_FONT_URL) font_url = String(v || '')
    }
    return {
      breaks,
      strip_h1,
      heading_ids,
      ext_blank,
      href_prefix,
      src_prefix,
      hrefResolve,
      mathRender,
      ensure_font,
      font_url
    }
  }
