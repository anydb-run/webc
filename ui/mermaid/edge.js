import { GT, LT, PIPE, runEnd, skipWs } from '../scan/_.js'
import { ED_DASH, ED_SOLID, ED_THICK } from './const.js'

const ES_DASH = 1,
  ES_DOT = 2,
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
  finishEdge = (s, end, style, arrow_start, arrow_end) => {
    const [pipe_label, next] = parsePipeLabel(s, end)
    return [style, arrow_start, arrow_end, pipe_label, next]
  },
  // Scan inline edge label starting after opener (`-- `, `-. `, `== `, or `-.`).
  scanInline = (s, start, style) => {
    const marker =
      style === ED_DASH ? CC_DOT : style === ED_THICK ? CC_EQ : CC_DASH
    for (let i = start; i < s.length; ++i) {
      if (s.charCodeAt(i) !== marker) continue
      const j = runEnd(s, i, marker),
        count = j - i,
        tail = style === ED_DASH && s.charCodeAt(j) === CC_DASH ? j + 1 : j,
        arrow =
          s.charCodeAt(tail) === GT &&
          (style !== ED_DASH || tail !== j) &&
          (style !== ED_THICK || count >= 2)
      if (arrow || (style === ED_SOLID && count >= 3)) {
        const label = s.slice(start, i).trim()
        if (label) return [style, 0, +arrow, label, arrow ? tail + 1 : j]
      }
      i = j - 1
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
      return scanInline(s, end + 1, ED_THICK)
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
      return scanInline(s, spaced ? pos + 1 : pos, ED_DASH)
    }
    return null
  }
  if (dashes >= 2 && tail === GT) return finishEdge(s, pos + 1, ED_SOLID, 0, 1)
  if (dashes >= 3) return finishEdge(s, pos, ED_SOLID, 0, 0)
  if (!arrow_start && !cap_cc && dashes === 2 && tail === 32)
    return scanInline(s, pos + 1, ED_SOLID)
  return null
}
