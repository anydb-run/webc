import { ALIGN_CENTER, ALIGN_LEFT, ALIGN_NONE, ALIGN_RIGHT } from './const.js'

// Split a GFM table row into cell strings respecting escaped pipes and code spans
export const tableRowCells = (line) => {
    const t = line.trim()
    if (!t.includes('|')) return null
    let start = 0,
      end = t.length
    if (t[0] === '|') start = 1
    if (end > start && t[end - 1] === '|' && t[end - 2] !== '\\') --end

    const cell_li = []
    let cur = '',
      tick_len = 0
    for (let i = start; i < end; ++i) {
      const ch = t[i]
      if (ch === '\\' && t[i + 1] === '|') {
        cur += '|'
        ++i
        continue
      }
      if (ch === '`') {
        let run = 1
        while (t[i + run] === '`') ++run
        if (tick_len === 0) tick_len = run
        else if (run === tick_len) tick_len = 0
        cur += t.slice(i, i + run)
        i += run - 1
        continue
      }
      if (ch === '|' && tick_len === 0) {
        cell_li.push(cur.trim())
        cur = ''
        continue
      }
      cur += ch
    }
    cell_li.push(cur.trim())
    return cell_li
  },
  // Parse a GFM delimiter row into column alignments, or null if invalid
  tableAlignParse = (line) => {
    const cell_li = tableRowCells(line)
    if (!cell_li || cell_li.length === 0) return null
    const align_li = []
    for (const raw of cell_li) {
      const cell = raw.trim()
      if (!cell) return null
      const left = cell.startsWith(':'),
        right = cell.endsWith(':'),
        mid = cell.slice(left ? 1 : 0, right ? cell.length - 1 : cell.length)
      if (!mid.length) return null
      for (let i = 0; i < mid.length; ++i) {
        if (mid[i] !== '-') return null
      }
      align_li.push(
        left && right
          ? ALIGN_CENTER
          : right
            ? ALIGN_RIGHT
            : left
              ? ALIGN_LEFT
              : ALIGN_NONE
      )
    }
    return align_li
  }
