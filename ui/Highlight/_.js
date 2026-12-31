import './_.styl'
import sourceRange from './literal.js'
import lineWalk from './line.js'
import { queryParse, lineMatch, MISS } from './query.js'

const HIGHLIGHT_NAME = 'search-hit',
  CURRENT = 'search-current',
  MAX_RANGES = 2000,
  rangeOf = (node_li, offset, text, lower, pos, length) => {
    const [start, end] = sourceRange(text, lower, pos, length),
      range = document.createRange()
    let idx = 0,
      base = 0
    const advance = (target) => {
      while (base + node_li[idx].length <= target) {
        base += node_li[idx].length
        ++idx
      }
    }
    advance(offset + start)
    range.setStart(node_li[idx], offset + start - base)
    advance(offset + end - 1)
    range.setEnd(node_li[idx], offset + end - base)
    return range
  },
  termsMark = (hits, lower, term_li, make) => {
    for (const term of term_li) {
      let pos = lower.indexOf(term)
      while (pos >= 0 && hits.size < MAX_RANGES) {
        hits.add(make(pos, term.length))
        pos = lower.indexOf(term, pos + term.length)
      }
    }
  },
  focusRange = (range) => {
    const current = new Highlight(range)
    current.priority = 1
    CSS.highlights.set(CURRENT, current)
    const { top } = range.getBoundingClientRect()
    window.scrollBy({ top: top - window.innerHeight / 3, behavior: 'instant' })
  }

export const highlightSupported = () =>
    Boolean(globalThis.CSS?.highlights && globalThis.Highlight),
  highlightClear = (name = HIGHLIGHT_NAME) => {
    if (!highlightSupported()) return
    CSS.highlights.delete(name)
    if (name === HIGHLIGHT_NAME) CSS.highlights.delete(CURRENT)
  },
  // Snippets are already filtered. Required terms may be outside the excerpt.
  highlightPreview = (labels, { term_li }, name) => {
    if (!highlightSupported()) return
    const hits = new Highlight()
    for (const label of labels) {
      const node = label.firstChild
      if (!node) continue
      const text = node.data,
        lower = text.toLowerCase()
      termsMark(
        hits,
        lower,
        term_li,
        rangeOf.bind(null, [node], 0, text, lower)
      )
      if (hits.size >= MAX_RANGES) break
    }
    CSS.highlights.set(name, hits)
  },
  highlightSet = (root, query, name = HIGHLIGHT_NAME, selected = -1) => {
    if (!highlightSupported()) return 0
    highlightClear(name)
    if (!root || !query) return 0
    const pattern = queryParse(query, document.documentElement.lang),
      { term_li } = pattern,
      hits = new Highlight()
    let current
    lineWalk(root, (text, idx, node_li, offset) => {
      if (hits.size >= MAX_RANGES && idx !== selected) return
      const lower = text.toLowerCase(),
        [tier, start, length] = lineMatch(lower, pattern)
      if (tier === MISS) return
      const make = rangeOf.bind(null, node_li, offset, text, lower)
      if (idx === selected) current = make(start, length)
      termsMark(hits, lower, term_li, make)
    })
    if (hits.size) CSS.highlights.set(name, hits)
    if (current) focusRange(current)
    return hits.size
  }
