import {
  SH_CIRCLE,
  SH_CYL,
  SH_DIAM,
  SH_RECT,
  SH_ROUND,
  SH_STADIUM,
  SH_SUB
} from './const.js'
import { DELIM, fieldEach, idEnd, tokenEnd, unquote } from './scan.js'

const SH_ATTR = -2,
  SHAPE_LI = [
    ['@{', '}', SH_ATTR],
    ['([', '])', SH_STADIUM, 'stadium'],
    ['[(', ')]', SH_CYL, 'cyl'],
    ['((', '))', SH_CIRCLE, 'circle'],
    ['[[', ']]', SH_SUB, 'subproc'],
    ['[', ']', SH_RECT, 'rect'],
    ['(', ')', SH_ROUND, 'rounded'],
    ['{', '}', SH_DIAM, 'diamond']
  ],
  parseShape = (s, i) => {
    for (const [open, close, shape] of SHAPE_LI) {
      if (!s.startsWith(open, i)) continue
      const start = i + open.length,
        j = tokenEnd(s, start, DELIM, close)
      if (j < s.length) return [shape, s.slice(start, j), j + close.length]
    }
  }

export const nodeRead = (s, i, edge_id_set) => {
  const id_end = idEnd(s, i)
  if (id_end === i) return null
  const id = s.slice(i, id_end)
  if (s.startsWith('@{', id_end) && edge_id_set.has(id)) return null
  let pos = id_end,
    shape = -1,
    label = null,
    cls = ''
  const sh = pos < s.length && parseShape(s, pos)
  if (sh) {
    shape = sh[0]
    label = sh[1]
    pos = sh[2]
    if (shape === SH_ATTR) {
      shape = -1
      label = null
      fieldEach(sh[1], (key, val) => {
        if (key === 'label') label = val
        if (key === 'shape') {
          const name = unquote(val)
          shape = SHAPE_LI.find((row) => row[3] === name)?.[2] ?? -1
        }
      })
    }
  }
  if (s.startsWith(':::', pos)) {
    const c_start = pos + 3,
      c_end = idEnd(s, c_start)
    if (c_end > c_start) {
      cls = s.slice(c_start, c_end)
      pos = c_end
    }
  }
  return [id, shape, label, cls, pos]
}
