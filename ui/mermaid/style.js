import {
  BACKSLASH,
  BANG,
  GT,
  LPAREN,
  LT,
  STAR,
  asciiEq,
  escHtml,
  skipWs
} from '../scan/_.js'
import { fieldEach } from './scan.js'

const CC_SEMI = 59,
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
  stripImportant = (text) => {
    while (text.length >= 10 && asciiEq(text, text.length - 10, '!important'))
      text = text.slice(0, -10).trimEnd()
    return text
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

export const parseDecls = (raw) => {
    const out_li = []
    fieldEach(raw, (prop, text) => {
      const val = stripImportant(text)
      if (val && SAFE_PROP.has(prop) && isSafeCssVal(val))
        out_li.push([prop, val])
    })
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
