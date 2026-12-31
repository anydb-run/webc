import { findTagClose } from './char.js'
import { isAlpha, isAlnum, isDigit, isWs, scanWhile } from '../scan/_.js'
import { decodeEntities } from './entity.js'

const BAD_TAG_SET = /*#__PURE__*/ new Set([
    'script',
    'iframe',
    'object',
    'embed',
    'frame',
    'frameset',
    'noembed',
    'noscript',
    'style',
    'template',
    'link',
    'meta',
    'base',
    'form'
  ]),
  RAW_BODY_TAG_SET = /*#__PURE__*/ new Set([
    'script',
    'style',
    'noscript',
    'template'
  ]),
  VOID_TAG_SET = /*#__PURE__*/ new Set([
    'area',
    'base',
    'br',
    'col',
    'embed',
    'hr',
    'img',
    'input',
    'link',
    'meta',
    'source',
    'track',
    'wbr'
  ]),
  URI_ATTR_SET = /*#__PURE__*/ new Set([
    'href',
    'src',
    'action',
    'formaction',
    'poster',
    'xlink:href'
  ]),
  isControlOrSpace = (cc) =>
    cc <= 32 ||
    cc === 160 ||
    cc === 0x1680 ||
    cc === 0x180e ||
    (cc >= 0x2000 && cc <= 0x2029) ||
    cc === 0x205f ||
    cc === 0x3000,
  isProtoChar = (cc) =>
    (cc >= 97 && cc <= 122) ||
    isDigit(cc) ||
    cc === 46 ||
    cc === 47 ||
    cc === 43 ||
    cc === 45,
  stripControlWs = (str) => {
    let out = ''
    for (let i = 0; i < str.length; ++i) {
      if (!isControlOrSpace(str.charCodeAt(i))) out += str[i]
    }
    return out
  },
  isAsciiNameChar = (cc) =>
    isAlnum(cc) || cc === 45 || cc === 95 || cc === 58 || cc === 46,
  parseAttrs = (raw_attr_str) => {
    const out_li = []
    let i = 0
    const len = raw_attr_str.length
    while (i < len) {
      while (
        i < len &&
        (isWs(raw_attr_str.charCodeAt(i)) || raw_attr_str.charCodeAt(i) === 47)
      ) {
        ++i
      }
      if (i >= len) break
      const name_start = i
      i = scanWhile(raw_attr_str, i, isAsciiNameChar)
      if (i === name_start) {
        ++i
        continue
      }
      const name = raw_attr_str.slice(name_start, i),
        low = name.toLowerCase(),
        k = scanWhile(raw_attr_str, i, isWs)
      let val = '',
        has_val = false
      if (k < len && raw_attr_str.charCodeAt(k) === 61) {
        has_val = true
        i = scanWhile(raw_attr_str, k + 1, isWs)
        if (i < len) {
          const q = raw_attr_str.charCodeAt(i)
          if (q === 34 || q === 39) {
            ++i
            const v_start = i
            while (i < len && raw_attr_str.charCodeAt(i) !== q) ++i
            val = raw_attr_str.slice(v_start, i)
            if (i < len) ++i
          } else {
            const v_start = i
            while (i < len && !isWs(raw_attr_str.charCodeAt(i))) ++i
            val = raw_attr_str.slice(v_start, i)
          }
        }
      } else {
        i = k
      }

      if (low.startsWith('on')) continue
      if (low === 'srcset') {
        const cleaned = safeSrcset(val)
        if (!cleaned && val.trim() !== '') continue
        out_li.push(
          has_val ? name + '="' + cleaned.replaceAll('"', '&quot;') + '"' : name
        )
        continue
      }
      if (URI_ATTR_SET.has(low)) {
        const cleaned = safeUrl(val)
        if (!cleaned && val.trim() !== '') continue
        out_li.push(
          has_val ? name + '="' + cleaned.replaceAll('"', '&quot;') + '"' : name
        )
        continue
      }
      out_li.push(
        has_val ? name + '="' + val.replaceAll('"', '&quot;') + '"' : name
      )
    }
    return out_li
  }

// Validate each candidate URL inside an HTML srcset attribute
const safeSrcset = (raw) => {
  const out_li = []
  for (const part of raw.split(',')) {
    const trimmed = part.trim()
    if (!trimmed) continue
    let ws = 0
    while (ws < trimmed.length && !isWs(trimmed.charCodeAt(ws))) ++ws
    const url = trimmed.slice(0, ws),
      rest = trimmed.slice(ws).trim(),
      cleaned = safeUrl(url)
    if (!cleaned && url) continue
    out_li.push(rest ? cleaned + ' ' + rest : cleaned)
  }
  return out_li.join(', ')
}

// Validate a URL string against XSS protocols using pure char codes (no regex)
export const safeUrl = (raw) => {
    const trimmed = raw.trim()
    if (!trimmed) return ''
    const decoded = decodeEntities(trimmed),
      collapsed = stripControlWs(decoded).toLowerCase(),
      colon_idx = collapsed.indexOf(':')
    if (colon_idx !== -1) {
      const proto = collapsed.slice(0, colon_idx)
      if (
        !collapsed.startsWith('.') &&
        !collapsed.startsWith('/') &&
        !collapsed.startsWith('#')
      ) {
        for (let i = 0; i < proto.length; ++i) {
          if (!isProtoChar(proto.charCodeAt(i))) return ''
        }
        if (proto === 'javascript' || proto === 'vbscript') return ''
        if (proto === 'data' && !collapsed.startsWith('data:image/')) return ''
      }
    }
    return trimmed
  },
  // Encode non-ASCII or unsafe characters in URL for href/src emission
  encodeUrlAttr = (raw) => {
    let out = ''
    for (let i = 0; i < raw.length; ++i) {
      const cc = raw.charCodeAt(i)
      if (cc > 127 || cc === 32) {
        if (cc >= 0xd800 && cc <= 0xdbff && i + 1 < raw.length) {
          out += encodeURIComponent(raw.slice(i, i + 2))
          ++i
        } else {
          out += encodeURIComponent(raw[i])
        }
      } else if (cc === 34) {
        out += '%22'
      } else if (cc === 60) {
        out += '%3C'
      } else if (cc === 62) {
        out += '%3E'
      } else {
        out += raw[i]
      }
    }
    return out
  },
  // Sanitize an arbitrary HTML fragment cleanly without DOMParser or regex
  safeHtml = (src) => {
    let out = '',
      i = 0
    const len = src.length
    while (i < len) {
      const lt = src.indexOf('<', i)
      if (lt === -1) {
        out += src.slice(i)
        break
      }
      if (lt > i) out += src.slice(i, lt)
      if (src.startsWith('<!--', lt)) {
        const end = src.indexOf('-->', lt + 4)
        i = end === -1 ? len : end + 3
        continue
      }
      const next_cc = src.charCodeAt(lt + 1),
        is_close = next_cc === 47,
        name_pos = is_close ? lt + 2 : lt + 1
      if (!isAlpha(src.charCodeAt(name_pos))) {
        out += '&lt;'
        i = lt + 1
        continue
      }
      const gt = findTagClose(src, name_pos)
      if (gt === -1) {
        out += '&lt;' + src.slice(lt + 1)
        break
      }
      let p = name_pos
      while (p < gt && isAsciiNameChar(src.charCodeAt(p))) ++p
      const tag_low = src.slice(name_pos, p).toLowerCase()
      if (BAD_TAG_SET.has(tag_low)) {
        i = gt + 1
        if (!is_close && RAW_BODY_TAG_SET.has(tag_low)) {
          const close_needle = '</' + tag_low + '>'
          let close_pos = -1,
            scan = i
          while (scan < len) {
            const c = src.indexOf('</', scan)
            if (c === -1) break
            if (
              src.slice(c, c + close_needle.length).toLowerCase() ===
              close_needle
            ) {
              close_pos = c + close_needle.length
              break
            }
            scan = c + 2
          }
          if (close_pos !== -1) i = close_pos
        }
        continue
      }
      if (is_close) {
        if (!VOID_TAG_SET.has(tag_low)) out += '</' + tag_low + '>'
        i = gt + 1
        continue
      }
      const self_close = src.charCodeAt(gt - 1) === 47,
        raw_attrs = src.slice(p, self_close ? gt - 1 : gt),
        attr_li = parseAttrs(raw_attrs),
        attr_str = attr_li.length > 0 ? ' ' + attr_li.join(' ') : ''
      out += '<' + tag_low + attr_str + '>'
      i = gt + 1
    }
    return out
  }
