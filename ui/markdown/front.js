import { isHorizWs, normNewline } from './char.js'

const stripQuotes = (val) => {
  const t = val.trim()
  if (
    t.length >= 2 &&
    ((t[0] === '"' && t[t.length - 1] === '"') ||
      (t[0] === "'" && t[t.length - 1] === "'"))
  ) {
    return t.slice(1, -1)
  }
  return t
}

// Extract top-level YAML-like key/value and list frontmatter between --- fences
export const frontParse = (raw_text) => {
  const text = normNewline(raw_text)
  if (!text.startsWith('---')) return { meta: {}, body: text }
  const first_nl = text.indexOf('\n')
  if (first_nl === -1) return { meta: {}, body: text }
  for (let i = 3; i < first_nl; ++i) {
    if (!isHorizWs(text.charCodeAt(i))) return { meta: {}, body: text }
  }

  const lines = text.slice(first_nl + 1).split('\n')
  let end_idx = -1
  for (let i = 0; i < lines.length; ++i) {
    const trimmed = lines[i].trim()
    if (trimmed === '---' || trimmed === '...') {
      end_idx = i
      break
    }
  }
  if (end_idx === -1) return { meta: {}, body: text }

  const meta = {}
  let cur_list_key = ''
  for (let i = 0; i < end_idx; ++i) {
    const line = lines[i],
      trimmed = line.trim()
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
    meta,
    body: lines.slice(end_idx + 1).join('\n')
  }
}
