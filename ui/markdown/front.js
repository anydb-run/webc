import { isHorizWs, normNewline } from './char.js'

// Trim matching single or double outer quotes around a scalar string
export const stripQuotes = (val) => {
    const t = val.trim()
    if (
      t.length >= 2 &&
      ((t[0] === '"' && t.at(-1) === '"') || (t[0] === "'" && t.at(-1) === "'"))
    ) {
      return t.slice(1, -1)
    }
    return t
  },
  // Split `#a #b` or list items into bare tag names, dropping empties and leading `#`
  tagLi = (raw) =>
    (raw?.constructor === Array ? raw : String(raw ?? '').split(' '))
      .map((s) => s.trim())
      .map((s) => (s.startsWith('#') ? s.slice(1) : s))
      .filter(Boolean),
  // Keep only supported keys: date, author, tag_li (from `tag`), publish (false skips the page)
  metaNorm = (raw) => ({
    date: String(raw.date ?? ''),
    author: String(raw.author ?? ''),
    tag_li: tagLi(raw.tag),
    publish: String(raw.publish ?? '').toLowerCase() !== 'false'
  }),
  // Extract top-level YAML-like key/value and list frontmatter between --- fences
  frontParse = (raw_text) => {
    const text = normNewline(raw_text),
      plain = () => ({ meta: metaNorm({}), body: text })
    if (!text.startsWith('---')) return plain()
    const first_nl = text.indexOf('\n')
    if (first_nl === -1) return plain()
    for (let i = 3; i < first_nl; ++i) {
      if (!isHorizWs(text.charCodeAt(i))) return plain()
    }

    const line_li = text.slice(first_nl + 1).split('\n'),
      end_idx = line_li.findIndex((line) => {
        const trimmed = line.trim()
        return trimmed === '---' || trimmed === '...'
      })
    if (end_idx === -1) return plain()

    const meta = {}
    let cur_list_key = ''
    for (let i = 0; i < end_idx; ++i) {
      const trimmed = line_li[i].trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      if (trimmed.startsWith('- ') && cur_list_key) {
        meta[cur_list_key].push(stripQuotes(trimmed.slice(2)))
        continue
      }
      const colon = trimmed.indexOf(':')
      if (colon <= 0) continue
      const key = trimmed.slice(0, colon).trim(),
        val = trimmed.slice(colon + 1).trim()
      if (!val) {
        meta[key] = []
        cur_list_key = key
      } else {
        cur_list_key = ''
        meta[key] = stripQuotes(val)
      }
    }

    return {
      meta: metaNorm(meta),
      body: line_li.slice(end_idx + 1).join('\n')
    }
  }
