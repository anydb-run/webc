import { isAlpha, isAlnum, isDigit, isHex } from './char.js'

const NAMED_ENTITY = {
    __proto__: null,
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: '\u00A0',
    copy: '©',
    reg: '®',
    trade: '™',
    mdash: '—',
    ndash: '–',
    hellip: '…',
    laquo: '«',
    raquo: '»',
    times: '×',
    divide: '÷'
  },
  safeCodePoint = (cp) => {
    if (cp <= 0 || cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff)) {
      return '\uFFFD'
    }
    return String.fromCodePoint(cp)
  }

// Decode numeric and common named HTML entities using a pure character-code scan
export const decodeEntities = (str) => {
  if (!str || !str.includes('&')) return str
  let out = '',
    i = 0
  const len = str.length
  while (i < len) {
    const amp = str.indexOf('&', i)
    if (amp === -1) {
      out += str.slice(i)
      break
    }
    out += str.slice(i, amp)
    let j = amp + 1
    if (str.charCodeAt(j) === 35) {
      ++j
      const is_hex = str.charCodeAt(j) === 120 || str.charCodeAt(j) === 88
      if (is_hex) ++j
      const start = j
      while (
        j < len &&
        (is_hex ? isHex(str.charCodeAt(j)) : isDigit(str.charCodeAt(j)))
      ) {
        ++j
      }
      if (j > start && j < len && str.charCodeAt(j) === 59 && j - start <= 8) {
        const cp = Number.parseInt(str.slice(start, j), is_hex ? 16 : 10)
        out += safeCodePoint(cp)
        i = j + 1
        continue
      }
    } else if (isAlpha(str.charCodeAt(j))) {
      const start = j
      while (j < len && isAlnum(str.charCodeAt(j)) && j - start <= 16) ++j
      if (j < len && str.charCodeAt(j) === 59) {
        const val = NAMED_ENTITY[str.slice(start, j)]
        if (val !== undefined) {
          out += val
          i = j + 1
          continue
        }
      }
    }
    out += '&'
    i = amp + 1
  }
  return out
}
