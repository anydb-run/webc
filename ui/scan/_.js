// Pure character-code helpers (zero regular expressions)
export const LF = 10,
  CR = 13,
  BANG = 33,
  DOLLAR = 36,
  LPAREN = 40,
  RPAREN = 41,
  STAR = 42,
  LT = 60,
  GT = 62,
  LBRACKET = 91,
  BACKSLASH = 92,
  RBRACKET = 93,
  UNDER = 95,
  TICK = 96,
  PIPE = 124,
  TILDE = 126,
  runEnd = (src, start, cc) => {
    let end = start + 1
    while (src.charCodeAt(end) === cc) ++end
    return end
  },
  isHorizWs = (cc) => cc === 32 || cc === 9,
  isWs = (cc) => cc === 32 || cc === 9 || cc === LF || cc === CR || cc === 12,
  isDigit = (cc) => cc >= 48 && cc <= 57,
  isAlpha = (cc) => (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122),
  isAlnum = (cc) => isAlpha(cc) || isDigit(cc),
  isHex = (cc) =>
    isDigit(cc) || (cc >= 65 && cc <= 70) || (cc >= 97 && cc <= 102),
  isAsciiPunct = (cc) =>
    (cc >= 33 && cc <= 47) ||
    (cc >= 58 && cc <= 64) ||
    (cc >= 91 && cc <= 96) ||
    (cc >= 123 && cc <= 126),
  scanWhile = (src, i, match) => {
    while (i < src.length && match(src.charCodeAt(i))) ++i
    return i
  },
  skipWs = (src, i) => scanWhile(src, i, isHorizWs),
  asciiLower = (cc) => (cc >= 65 && cc <= 90 ? cc + 32 : cc),
  asciiEq = (src, pos, lower) => {
    const len = lower.length
    if (pos + len > src.length) return false
    for (let i = 0; i < len; ++i) {
      if (asciiLower(src.charCodeAt(pos + i)) !== lower.charCodeAt(i))
        return false
    }
    return true
  },
  asciiWord = (src, pos, lower) => {
    if (!asciiEq(src, pos, lower)) return -1
    const end = pos + lower.length
    return end >= src.length || isWs(src.charCodeAt(end)) ? end : -1
  },
  nextLine = (src, pos) => {
    const len = src.length
    let end = pos
    while (end < len) {
      const cc = src.charCodeAt(end)
      if (cc === LF) return [end, end + 1]
      if (cc === CR)
        return [end, src.charCodeAt(end + 1) === LF ? end + 2 : end + 1]
      ++end
    }
    return [len, len]
  },
  // Start after the opener. Escaped characters never change the nesting depth.
  pairEnd = (src, start, left, right, skip, stop) => {
    let depth = 0
    for (let i = start; i < src.length; ++i) {
      const cc = src.charCodeAt(i)
      if (cc === BACKSLASH) ++i
      else if (cc === left) ++depth
      else if (cc === right) {
        if (!depth) return i
        --depth
      } else if (stop && stop(cc)) return depth ? -1 : i
      else if (skip) i = skip(src, i, cc)
    }
    return -1
  },
  // Escape HTML special characters in text or code blocks
  escHtml = (str) => {
    let out = '',
      last = 0
    for (let i = 0; i < str.length; ++i) {
      const cc = str.charCodeAt(i)
      let rep = ''
      if (cc === 38) rep = '&amp;'
      else if (cc === LT) rep = '&lt;'
      else if (cc === GT) rep = '&gt;'
      else if (cc === 34) rep = '&quot;'
      else if (cc === 39) rep = '&#39;'
      if (rep) {
        if (i > last) out += str.slice(last, i)
        out += rep
        last = i + 1
      }
    }
    return last === 0 ? str : out + str.slice(last)
  }
