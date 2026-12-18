import { normNewline } from './char.js'
import { skipWs } from '../scan/_.js'

const metaNew = () => ({ date: '', author: '', tag_li: [], publish: true })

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
  frontParse = (raw_text) => {
    const text = normNewline(raw_text),
      plain = () => ({ meta: metaNew(), body: text })
    if (!text.startsWith('---')) return plain()
    const start = skipWs(text, 3)
    if (text[start] !== '\n') return plain()

    // Stop scanning at the closing fence, regardless of the document size.
    const meta = metaNew(),
      addTag = (value) => {
        let tag = value.trim()
        if (tag.startsWith('#')) tag = tag.slice(1)
        if (tag) meta.tag_li.push(tag)
      }
    let tags = false
    for (let pos = start + 1; pos < text.length;) {
      const end = text.indexOf('\n', pos),
        line = text.slice(pos, end < 0 ? text.length : end).trim()
      pos = end < 0 ? text.length : end + 1
      if (line === '---' || line === '...')
        return { meta, body: text.slice(pos) }
      if (!line || line.startsWith('#')) continue
      if (tags && line.startsWith('- ')) {
        addTag(stripQuotes(line.slice(2)))
        continue
      }
      const colon = line.indexOf(':')
      if (colon <= 0) continue
      const key = line.slice(0, colon).trim(),
        raw = line.slice(colon + 1).trim(),
        value = stripQuotes(raw)
      tags = key === 'tag' && !raw
      if (key === 'tag') {
        meta.tag_li.length = 0
        if (value) value.split(' ').forEach(addTag)
      } else if (key === 'date') meta.date = value
      else if (key === 'author') meta.author = value
      else if (key === 'publish') meta.publish = value.toLowerCase() !== 'false'
    }
    return plain()
  }
