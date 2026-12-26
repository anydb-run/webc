import { isAlnum } from '../scan/_.js'

// Normalize CRLF and bare CR to LF without regex
export const normNewline = (src) =>
    src.includes('\r')
      ? src.replaceAll('\r\n', '\n').replaceAll('\r', '\n')
      : src,
  // Inline HTML stops at an unquoted opening bracket.
  findTagClose = (str, start, stop) => {
    let quote = 0
    for (let i = start; i < str.length; ++i) {
      const cc = str.charCodeAt(i)
      if (quote) {
        if (cc === quote) quote = 0
      } else if (cc === 34 || cc === 39) {
        quote = cc
      } else if (cc === stop) {
        return -1
      } else if (cc === 62) {
        return i
      }
    }
    return -1
  },
  // Generate URL-safe anchor slug from heading text
  slugify = (text, used_map = null) => {
    const lower = text.trim().toLowerCase()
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
  }
