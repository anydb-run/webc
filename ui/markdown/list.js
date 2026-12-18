import { isDigit, isHorizWs } from '../scan/_.js'
import { N_CHECK, N_LI, N_OL, N_P, N_UL } from './const.js'

const PARAGRAPH = 0,
  GAP = 1,
  BLOCK = 2

export const countIndent = (line, limit, idx = 0, sp = 0) => {
    while (idx < line.length && sp < limit) {
      const cc = line.charCodeAt(idx)
      if (cc === 32) {
        ++sp
        ++idx
      } else if (cc === 9) {
        sp += 4 - (sp % 4)
        ++idx
      } else break
    }
    return [sp, idx]
  },
  listMarker = (line, indent, pos = indent) => {
    if (pos < 0) return null
    let end = pos
    while (end - pos < 9 && isDigit(line.charCodeAt(end))) ++end
    const ordered = end > pos,
      marker = line[end],
      after = end + 1
    if (ordered) {
      if (marker !== '.' && marker !== ')') return null
    } else if (marker !== '-' && marker !== '*' && marker !== '+') return null
    if (!isHorizWs(line.charCodeAt(after))) return null

    // One to four columns separate the marker and body. Excess starts indented code.
    const col = indent + after - pos,
      [width, body] = countIndent(line, col + 5, after, col),
      single = width > col + 4 || body === line.length
    return {
      ordered,
      marker,
      start: ordered ? Number(line.slice(pos, end)) : 1,
      content_col: single ? col + 1 : width,
      rest:
        width > col + 4
          ? ' '.repeat(width - col - 1) + line.slice(body)
          : line.slice(body)
    }
  },
  // A child consumes its own half-open line range. No per-item line buffer.
  listParse = (lines, i, limit, first, ctx, parseRange, interrupts) => {
    const items = []
    let item = first,
      loose = false
    do {
      const begin = i,
        { rest, content_col } = item,
        checked = rest.startsWith('[x] ') || rest.startsWith('[X] '),
        task = checked || rest.startsWith('[ ] ')
      lines[i] = task ? rest.slice(4) : rest
      let end = ++i,
        state = PARAGRAPH
      item = null
      while (i < limit) {
        const line = lines[i],
          [col, pos] = countIndent(line, content_col)
        if (
          pos === line.length ||
          (isHorizWs(line.charCodeAt(pos)) && !line.trimEnd())
        ) {
          state = GAP
          lines[i] = ''
          ++i
          continue
        }
        if (col >= content_col) {
          if (state === GAP) {
            state = BLOCK
            loose = true
          }
          lines[i] = line.slice(pos)
        } else {
          if (col <= 3 && interrupts(line, pos)) break
          const next = listMarker(line, col, pos)
          if (next || state !== PARAGRAPH) {
            if (next?.marker === first.marker) {
              item = next
              if (state === GAP) loose = true
            }
            break
          }
          lines[i] = line.trimStart()
        }
        end = ++i
      }
      const sub = parseRange(lines, begin, end, ctx)
      if (task && sub[0]?.[0] === N_P) sub[0][1].unshift([N_CHECK, checked])
      items.push([N_LI, sub])
    } while (item)
    return [[first.ordered ? N_OL : N_UL, items, loose, first.start], i]
  }
