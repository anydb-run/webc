import { GT, LT, PIPE, runEnd, skipWs } from '../scan/_.js'
import { ED_DASH, ED_SOLID, ED_THICK } from './const.js'

const ES_DASH = 1,
  ES_DOT = 2,
  ES_EQ = 3,
  ES_TAIL = 4,
  CC_DASH = 45,
  CC_DOT = 46,
  CC_EQ = 61,
  CC_O = 111,
  CC_X = 120,
  parsePipeLabel = (s, pos) => {
    const i = skipWs(s, pos)
    if (s.charCodeAt(i) !== PIPE) return ['', i]
    const end = s.indexOf('|', i + 1)
    return end < 0 ? ['', i] : [s.slice(i + 1, end).trim(), end + 1]
  },
  finishEdge = (s, end, style, arrow_start, arrow_end, label = '') => {
    if (label) return [style, arrow_start, arrow_end, label, end]
    const [pipe_label, next] = parsePipeLabel(s, end)
    return [style, arrow_start, arrow_end, pipe_label, next]
  },
  // Scan inline edge label starting after opener (`-- `, `-. `, `== `, or `-.`).
  scanInline = (s, start, style, spaced) => {
    const len = s.length
    for (let i = start; i < len; ++i) {
      const cc = s.charCodeAt(i)
      if (style === ED_DASH && cc === CC_DOT) {
        const j = runEnd(s, i, CC_DOT)
        if (s.charCodeAt(j) === CC_DASH && s.charCodeAt(j + 1) === GT) {
          const label = s.slice(start, i).trim()
          if (label) return finishEdge(s, j + 2, ED_DASH, 0, 1, label)
        }
        i = j - 1
      } else if (style === ED_THICK && cc === CC_EQ) {
        const j = runEnd(s, i, CC_EQ)
        if (j - i >= 2 && s.charCodeAt(j) === GT) {
          const label = s.slice(start, i).trim()
          if (label) return finishEdge(s, j + 1, ED_THICK, 0, 1, label)
        }
        i = j - 1
      } else if (style === ED_SOLID && cc === CC_DASH) {
        const j = runEnd(s, i, CC_DASH),
          count = j - i
        if (count >= 1 && s.charCodeAt(j) === GT) {
          const label = s.slice(start, i).trim()
          if (label) return finishEdge(s, j + 1, ED_SOLID, 0, 1, label)
        }
        if (count >= 3 && spaced) {
          const label = s.slice(start, i).trim()
          if (label) return finishEdge(s, j, ED_SOLID, 0, 0, label)
        }
        i = j - 1
      }
    }
    return null
  }

// Numeric-state Mermaid edge operator scanner (zero regex).
// Returns `[style, arrow_start, arrow_end, label, next_pos]` or `null`.
export const parseEdgeOp = (s, raw_i) => {
  const len = s.length,
    i = skipWs(s, raw_i)
  if (i >= len) return null
  let pos = i,
    arrow_start = 0,
    cap_cc = 0
  const first = s.charCodeAt(pos)
  if (first === LT) {
    arrow_start = 1
    ++pos
  } else if (first === CC_O || first === CC_X) {
    cap_cc = first
    ++pos
  }
  const c = s.charCodeAt(pos)
  if (c === CC_EQ) {
    const end = runEnd(s, pos, CC_EQ),
      eqs = end - pos
    if (eqs >= 2 && s.charCodeAt(end) === GT)
      return finishEdge(s, end + 1, ED_THICK, arrow_start, 1)
    if (eqs >= 3 && !cap_cc) return finishEdge(s, end, ED_THICK, arrow_start, 0)
    if (!arrow_start && !cap_cc && eqs === 2 && s.charCodeAt(end) === 32)
      return scanInline(s, end + 1, ED_THICK, true)
    return null
  }
  if (c !== CC_DASH) return null

  let st = ES_DASH,
    has_dot = false,
    dashes = 0
  while (pos < len) {
    const ch = s.charCodeAt(pos)
    if (st === ES_DASH) {
      if (ch === CC_DASH) ++dashes
      else if (ch === CC_DOT && dashes >= 1) {
        has_dot = true
        st = ES_DOT
      } else break
    } else if (st === ES_DOT) {
      if (ch === CC_DASH) st = ES_TAIL
      else if (ch !== CC_DOT) break
    } else if (ch === CC_DOT) {
      st = ES_DOT
    } else if (ch !== CC_DASH) {
      break
    }
    ++pos
  }

  const tail = s.charCodeAt(pos)
  if (cap_cc && !has_dot && dashes >= 1 && tail === cap_cc)
    return finishEdge(s, pos + 1, ED_SOLID, 0, 0)
  if (arrow_start && !has_dot && dashes >= 1 && tail === GT)
    return finishEdge(s, pos + 1, ED_SOLID, 1, 1)
  if (arrow_start && has_dot && st === ES_TAIL && tail === GT)
    return finishEdge(s, pos + 1, ED_DASH, 1, 1)
  if (has_dot) {
    if (st === ES_TAIL && tail === GT)
      return finishEdge(s, pos + 1, ED_DASH, 0, 1)
    if (st === ES_TAIL) return finishEdge(s, pos, ED_DASH, 0, 0)
    if (!arrow_start && !cap_cc && dashes === 1 && st === ES_DOT) {
      const spaced = tail === 32
      return scanInline(s, spaced ? pos + 1 : pos, ED_DASH, spaced)
    }
    return null
  }
  if (dashes >= 2 && tail === GT) return finishEdge(s, pos + 1, ED_SOLID, 0, 1)
  if (dashes >= 3) return finishEdge(s, pos, ED_SOLID, 0, 0)
  if (!arrow_start && !cap_cc && dashes === 2 && tail === 32)
    return scanInline(s, pos + 1, ED_SOLID, true)
  return null
}
