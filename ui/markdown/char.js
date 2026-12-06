// Pure character-code helpers (zero regular expressions)
export const isHorizWs = (cc) => cc === 32 || cc === 9,
  isWs = (cc) => cc === 32 || cc === 9 || cc === 10 || cc === 13 || cc === 12,
  isDigit = (cc) => cc >= 48 && cc <= 57,
  isUpper = (cc) => cc >= 65 && cc <= 90,
  isLower = (cc) => cc >= 97 && cc <= 122,
  isAlpha = (cc) => (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122),
  isAlnum = (cc) => isAlpha(cc) || isDigit(cc),
  isHex = (cc) =>
    isDigit(cc) || (cc >= 65 && cc <= 70) || (cc >= 97 && cc <= 102),
  isAsciiPunct = (cc) =>
    (cc >= 33 && cc <= 47) ||
    (cc >= 58 && cc <= 64) ||
    (cc >= 91 && cc <= 96) ||
    (cc >= 123 && cc <= 126),
  // Normalize CRLF and bare CR to LF without regex
  normNewline = (str) => {
    const src = String(str ?? '')
    if (!src.includes('\r')) return src
    let out = ''
    for (let i = 0; i < src.length; ++i) {
      const cc = src.charCodeAt(i)
      if (cc === 13) {
        if (src.charCodeAt(i + 1) === 10) ++i
        out += '\n'
      } else {
        out += src[i]
      }
    }
    return out
  },
  skipWs = (str, idx) => {
    while (idx < str.length && isHorizWs(str.charCodeAt(idx))) ++idx
    return idx
  },
  // Escape HTML special characters in text or code blocks
  escHtml = (str) => {
    let out = '',
      last = 0
    for (let i = 0; i < str.length; ++i) {
      const cc = str.charCodeAt(i)
      let rep = ''
      if (cc === 38) rep = '&amp;'
      else if (cc === 60) rep = '&lt;'
      else if (cc === 62) rep = '&gt;'
      else if (cc === 34) rep = '&quot;'
      else if (cc === 39) rep = '&#39;'
      if (rep) {
        if (i > last) out += str.slice(last, i)
        out += rep
        last = i + 1
      }
    }
    return last === 0 ? str : out + str.slice(last)
  },
  // Generate URL-safe anchor slug from heading text
  slugify = (text, used_map = null) => {
    const lower = String(text ?? '')
      .trim()
      .toLowerCase()
    let slug = '',
      prev_dash = true
    for (let i = 0; i < lower.length; ++i) {
      const cc = lower.charCodeAt(i)
      if (isAlnum(cc) || cc > 127) {
        slug += lower[i]
        prev_dash = false
      } else if ((cc === 32 || cc === 45 || cc === 95) && !prev_dash) {
        slug += '-'
        prev_dash = true
      }
    }
    while (slug.endsWith('-')) slug = slug.slice(0, -1)
    if (!slug) slug = 'sec'
    if (!used_map) return slug
    const count = used_map.get(slug) || 0
    used_map.set(slug, count + 1)
    return count === 0 ? slug : slug + '-' + count
  },
  // Split string into lines on LF
  splitLines = (str) => {
    const norm = normNewline(str)
    return norm === '' ? [] : norm.split('\n')
  }
