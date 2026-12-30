import {
  BACKSLASH,
  BANG,
  GT,
  LPAREN,
  LT,
  RPAREN,
  STAR,
  asciiEq,
  escHtml,
  isWs,
  skipWs
} from '../scan/_.js'

const ST_PROP = 0,
  ST_VAL = 1,
  CC_COMMA = 44,
  CC_COLON = 58,
  CC_SEMI = 59,
  CC_LBRACE = 123,
  CC_RBRACE = 125,
  CC_SLASH = 47,
  CC_AT = 64,
  EMPTY_STYLE = ['', ''],
  SAFE_PROP = /*#__PURE__*/ new Set([
    'fill',
    'stroke',
    'color',
    'stroke-width',
    'stroke-dasharray',
    'rx',
    'ry',
    'fill-opacity',
    'stroke-opacity'
  ]),
  trimRange = (src, start, end) => {
    let a = start,
      b = end
    while (a < b && isWs(src.charCodeAt(a))) ++a
    while (b > a && isWs(src.charCodeAt(b - 1))) --b
    return src.slice(a, b)
  },
  // Strip trailing `!important` (case-insensitive) without regex.
  stripImportant = (val) => {
    const trimmed = trimRange(val, 0, val.length)
    let len = trimmed.length
    while (len >= 10 && asciiEq(trimmed, len - 10, '!important')) {
      len -= 10
      while (len > 0 && isWs(trimmed.charCodeAt(len - 1))) --len
    }
    return len === trimmed.length ? trimmed : trimmed.slice(0, len)
  },
  hasUnsafeFn = (val, pos, word) =>
    asciiEq(val, pos, word) &&
    val.charCodeAt(skipWs(val, pos + word.length)) === LPAREN,
  isSafeCssVal = (val) => {
    const len = val.length
    for (let i = 0; i < len; ++i) {
      const cc = val.charCodeAt(i)
      if (
        cc === LT ||
        cc === GT ||
        cc === CC_LBRACE ||
        cc === CC_RBRACE ||
        cc === CC_SEMI ||
        cc === BACKSLASH
      )
        return false
      if (cc === CC_SLASH && val.charCodeAt(i + 1) === STAR) return false
      if (cc === CC_AT && asciiEq(val, i, '@import')) return false
      if (cc === BANG && asciiEq(val, i, '!important')) return false
      if (asciiEq(val, i, 'javascript:')) return false
      if (
        hasUnsafeFn(val, i, 'url') ||
        hasUnsafeFn(val, i, 'expression') ||
        hasUnsafeFn(val, i, 'image-set')
      )
        return false
    }
    return true
  }

// Single-pass state machine splitting `prop:val, prop:rgb(1, 2, 3)` declarations.
export const parseDecls = (raw) => {
    const out_li = [],
      len = raw.length
    let st = ST_PROP,
      depth = 0,
      prop_start = 0,
      prop_end = 0,
      val_start = 0
    const flush = (end) => {
      if (st !== ST_VAL) return
      const prop = trimRange(raw, prop_start, prop_end).toLowerCase(),
        val = stripImportant(raw.slice(val_start, end))
      if (val && SAFE_PROP.has(prop) && isSafeCssVal(val))
        out_li.push([prop, val])
    }
    for (let i = 0; i < len; ++i) {
      const cc = raw.charCodeAt(i)
      if (st === ST_PROP) {
        if (cc === CC_COLON) {
          prop_end = i
          val_start = i + 1
          st = ST_VAL
          depth = 0
        } else if (cc === CC_COMMA) {
          prop_start = i + 1
        }
      } else if (cc === LPAREN) {
        ++depth
      } else if (cc === RPAREN && depth > 0) {
        --depth
      } else if (cc === CC_COMMA && depth === 0) {
        flush(i)
        prop_start = i + 1
        st = ST_PROP
      }
    }
    flush(len)
    return out_li
  },
  // Zero-allocation fast path when a node has no class or inline style overrides.
  nodeStyleAttrs = (node, class_map, style_map) => {
    const own = style_map.get(node.id)
    if (!node.cls_li.length && !own) return EMPTY_STYLE
    let shape = '',
      text = ''
    const push = (decl_li) => {
      for (const [prop, val] of decl_li) {
        if (prop === 'color') text += 'fill:' + escHtml(val) + ';'
        else shape += prop + ':' + escHtml(val) + ';'
      }
    }
    for (const cname of node.cls_li) {
      const c = class_map.get(cname)
      if (c) push(c)
    }
    if (own) push(own)
    return [
      shape ? ' style="' + shape + '"' : '',
      text ? ' style="' + text + '"' : ''
    ]
  }
