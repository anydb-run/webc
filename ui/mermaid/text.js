import { BACKSLASH, GT, LT, TICK, asciiEq, skipWs } from '../scan/_.js'
import { LINE_H } from './const.js'

const NARROW = "iltfjI1!|.,:;'`",
  WIDE = 'WMwm@%',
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
    let out = '',
      start = 0
    for (let i = 0; i < text.length; ++i) {
      const cc = text.charCodeAt(i)
      let end
      if (cc === BACKSLASH) {
        if (text.charCodeAt(i + 1) !== CC_N_LOW) {
          ++i
          continue
        }
        end = i + 2
      } else if (cc === LT) {
        end = matchBrEnd(text, i + 1)
        if (end < 0) continue
      } else continue
      out += text.slice(start, i) + '\n'
      start = end
      i = end - 1
    }
    return out + text.slice(start)
  }

export const measureText = (
  raw,
  font_size,
  bold = false,
  detail = font_size
) => {
  const norm = splitLabel(raw),
    line_li = norm.split('\n'),
    line_h = font_size * LINE_H,
    scale = bold ? 1.05 : 1
  let max_w = 0
  for (const [i, line] of line_li.entries()) {
    let sum = 0
    for (const ch of line) sum += charWidth(ch)
    const size = i ? detail : font_size,
      w = (sum * scale + 0.28) * size
    if (w > max_w) max_w = w
  }
  return [max_w, line_li.length * line_h, line_li, line_h]
}
