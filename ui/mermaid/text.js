import { BACKSLASH, GT, LT, TICK, asciiEq, skipWs } from '../scan/_.js'
import { FONT_DETAIL, FONT_NODE, LINE_H } from './const.js'

const NARROW = "iltfjI1!|.,:;'`",
  WIDE = 'WMwm@%',
  ST_TXT = 0,
  ST_LT = 1,
  ST_ESC = 2,
  CC_SLASH = 47,
  CC_N_LOW = 110,
  CC_QUOTE = 34,
  isZeroWidth = (c) =>
    c === 0xad ||
    (c >= 0x300 && c <= 0x36f) ||
    (c >= 0x1ab0 && c <= 0x1aff) ||
    (c >= 0x1dc0 && c <= 0x1dff) ||
    (c >= 0x200b && c <= 0x200f) ||
    (c >= 0x20d0 && c <= 0x20ff) ||
    (c >= 0xdc00 && c <= 0xdfff) ||
    (c >= 0xfe00 && c <= 0xfe0f) ||
    (c >= 0xfe20 && c <= 0xfe2f) ||
    c === 0xfeff,
  isFullwidth = (c) =>
    (c >= 0x1100 && c <= 0x115f) ||
    (c >= 0x2e80 && c <= 0xa4cf) ||
    (c >= 0xac00 && c <= 0xd7af) ||
    (c >= 0xd800 && c <= 0xdbff) ||
    (c >= 0xf900 && c <= 0xfaff) ||
    (c >= 0xfe30 && c <= 0xfe4f) ||
    (c >= 0xff00 && c <= 0xff60) ||
    (c >= 0xffe0 && c <= 0xffe6) ||
    c >= 0x20000,
  charWidth = (ch) => {
    const c = ch.codePointAt(0)
    if (c === undefined || isZeroWidth(c)) return 0
    if (isFullwidth(c)) return 1
    if (ch === ' ') return 0.3
    if (NARROW.includes(ch)) return 0.34
    if (WIDE.includes(ch)) return 0.78
    if (c >= 65 && c <= 90) return 0.66
    return 0.55
  },
  // Match `<br>`, `<br/>`, `<br />` starting right after `<`; returns index past `>` or -1.
  matchBrEnd = (text, after_lt) => {
    if (!asciiEq(text, after_lt, 'br')) return -1
    let j = skipWs(text, after_lt + 2)
    if (text.charCodeAt(j) === CC_SLASH) ++j
    return text.charCodeAt(j) === GT ? j + 1 : -1
  },
  splitLabel = (raw = '') => {
    let text = raw.trim()
    if (text.length >= 2) {
      const first = text.charCodeAt(0),
        last = text.charCodeAt(text.length - 1)
      if (
        (first === CC_QUOTE && last === CC_QUOTE) ||
        (first === TICK && last === TICK)
      )
        text = text.slice(1, -1)
    }
    const len = text.length
    let out = '',
      last_pos = 0,
      st = ST_TXT
    for (let i = 0; i < len; ++i) {
      const cc = text.charCodeAt(i)
      if (st === ST_TXT) {
        if (cc === LT) st = ST_LT
        else if (cc === BACKSLASH) st = ST_ESC
      } else if (st === ST_LT) {
        const br_end = matchBrEnd(text, i)
        if (br_end >= 0) {
          out += text.slice(last_pos, i - 1) + '\n'
          last_pos = br_end
          i = br_end - 1
          st = ST_TXT
        } else {
          st = cc === LT ? ST_LT : cc === BACKSLASH ? ST_ESC : ST_TXT
        }
      } else {
        if (cc === CC_N_LOW) {
          out += text.slice(last_pos, i - 1) + '\n'
          last_pos = i + 1
        }
        st = ST_TXT
      }
    }
    return last_pos === 0 ? text : out + text.slice(last_pos)
  }

export const measureText = (raw, font_size, bold = false) => {
  const norm = splitLabel(raw),
    line_li = norm.includes('\n') ? norm.split('\n') : [norm],
    line_h = font_size * LINE_H,
    scale = bold ? 1.05 : 1
  let max_w = 0
  for (const [i, line] of line_li.entries()) {
    let sum = 0
    for (const ch of line) sum += charWidth(ch)
    const size = i && font_size === FONT_NODE ? FONT_DETAIL : font_size,
      w = (sum * scale + 0.28) * size
    if (w > max_w) max_w = w
  }
  return [max_w, line_li.length * line_h, line_li, line_h]
}
