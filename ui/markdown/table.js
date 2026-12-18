import { BACKSLASH, PIPE, runEnd } from '../scan/_.js'
import { skipCode } from './span.js'
import { ALIGN_CENTER, ALIGN_LEFT, ALIGN_NONE, ALIGN_RIGHT } from './const.js'

const cellText = (line, start, end) =>
  line.slice(start, end).trim().replaceAll('\\|', '|')

// Slice once per cell. Only unescaped pipes outside code spans split a row.
export const tableRowCells = (line) => {
    const text = line.trim(),
      cell_li = []
    let start = text.startsWith('|') ? 1 : 0
    for (let i = start; i < text.length; ++i) {
      const cc = text.charCodeAt(i)
      if (cc === BACKSLASH) ++i
      else if (cc === PIPE) {
        cell_li.push(cellText(text, start, i))
        start = i + 1
      } else i = skipCode(text, i, cc)
    }
    if (start < text.length || !cell_li.length)
      cell_li.push(cellText(text, start, text.length))
    return cell_li
  },
  tableAlignParse = (line) => {
    if (!line.includes('|')) return null
    const cells = tableRowCells(line)
    for (let i = 0; i < cells.length; ++i) {
      const cell = cells[i],
        left = cell.startsWith(':'),
        right = cell.endsWith(':'),
        start = left ? 1 : 0,
        end = right ? cell.length - 1 : cell.length
      if (cell[start] !== '-' || runEnd(cell, start, 45) !== end) return null
      cells[i] = left
        ? right
          ? ALIGN_CENTER
          : ALIGN_LEFT
        : right
          ? ALIGN_RIGHT
          : ALIGN_NONE
    }
    return cells
  }
