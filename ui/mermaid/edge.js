import { GT, LT, PIPE, isHorizWs, runEnd, skipWs } from '../scan/_.js'
import { ED_DASH, ED_SOLID, ED_THICK } from './const.js'
import { CC_DASH, CC_DOT } from './scan.js'

const CC_EQ = 61,
  CC_O = 111,
  CC_X = 120,
  finishEdge = (s, end, style, arrow_start, arrow_end) => {
    const i = skipWs(s, end),
      j = s.charCodeAt(i) === PIPE ? s.indexOf('|', i + 1) : -1
    return [
      style,
      arrow_start,
      arrow_end,
      j < 0 ? '' : s.slice(i + 1, j).trim(),
      j < 0 ? i : j + 1
    ]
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

// Returns `[style, arrow_start, arrow_end, label, next_pos]` or `null`.
export const parseEdgeOp = (s, pos) => {
  const first = s.charCodeAt(pos),
    arrow_start = +(first === LT),
    cap_cc = first === CC_O || first === CC_X ? first : 0
  if (arrow_start || cap_cc) ++pos
  const marker = s.charCodeAt(pos)
  if (marker !== CC_EQ && marker !== CC_DASH) return null
  const end = runEnd(s, pos, marker),
    count = end - pos,
    tail = s.charCodeAt(end),
    thick = marker === CC_EQ,
    style = thick ? ED_THICK : ED_SOLID
  if (!thick) {
    if (cap_cc && tail === cap_cc) return finishEdge(s, end + 1, style, 0, 0)
    if (tail === CC_DOT) {
      pos = runEnd(s, end, CC_DOT)
      if (s.charCodeAt(pos) !== CC_DASH)
        return count === 1 && !arrow_start && !cap_cc
          ? scanInline(s, pos, ED_DASH)
          : null
      while (s.charCodeAt(pos) === CC_DASH || s.charCodeAt(pos) === CC_DOT)
        ++pos
      if (s.charCodeAt(pos - 1) !== CC_DASH) return null
      const arrow = +(s.charCodeAt(pos) === GT)
      return finishEdge(s, pos + arrow, ED_DASH, arrow_start && arrow, arrow)
    }
  }
  if ((count >= 2 || (!thick && arrow_start)) && tail === GT)
    return finishEdge(s, end + 1, style, arrow_start, 1)
  if (count >= 3 && (!thick || !cap_cc))
    return finishEdge(s, end, style, thick ? arrow_start : 0, 0)
  if (!arrow_start && !cap_cc && count === 2 && isHorizWs(tail))
    return scanInline(s, end + 1, style)
  return null
}
