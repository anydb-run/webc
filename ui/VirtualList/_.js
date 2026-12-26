import './_.styl'
import { $on, $reveal, $toggle, $un } from '../dom/_.js'
import resizeBind from '../dom/resize.js'
import rowIndex from './row_li.js'

const BUFFER = 3,
  VIRTUAL_THRESHOLD = 32,
  INITIAL_ROWS = 8

// The renderer owns the children. Padding accounts for unmounted rows.
export default (view, list, estimate, render, grid = false) => {
  let size = 0,
    cols = 1,
    gap = 0,
    width,
    rows,
    first,
    end
  const reset = () => {
      width = list.clientWidth
      if (grid && width) {
        const style = getComputedStyle(list)
        cols = style.gridTemplateColumns.split(' ').length
        gap = parseFloat(style.rowGap) || 0
      }
      rows = rowIndex(Math.ceil(size / cols), estimate, gap)
      first = -1
    },
    height = () => view.clientHeight || INITIAL_ROWS * estimate,
    sync = (measure = false) => {
      if (!rows) return
      if (width !== list.clientWidth) reset()
      const top = Math.max(0, view.scrollTop),
        anchor = rows.rowAt(top),
        start = Math.max(0, anchor - BUFFER),
        stop = Math.min(rows.count, rows.rowAt(top + height()) + BUFFER + 1),
        changed = start !== first || stop !== end
      if (!changed && !measure) return
      const bottom =
        top > 0 && Math.abs(view.scrollHeight - view.clientHeight - top) < 1
      if (changed) {
        first = start
        end = stop
        render(first * cols, Math.min(size, end * cols))
      }

      // Grid items stretch to the tallest cell in their row.
      const before = rows.position(anchor)
      for (let i = first; i < end; ++i) {
        const cell = list.children[(i - first) * cols]
        rows.measure(i, cell.getBoundingClientRect().height)
      }
      const total_h = rows.position(rows.count)
      list.style.paddingTop = rows.position(first) + 'px'
      list.style.paddingBottom = total_h - rows.position(end) + 'px'
      // Removing children may temporarily clamp scrollTop before padding catches up.
      const target = bottom
        ? Math.max(0, total_h - view.clientHeight)
        : top + rows.position(anchor) - before
      if (view.scrollTop !== target) view.scrollTop = target
    },
    clear = () => {
      rows = null
      $toggle(list, 'VirtualList', false)
      list.style.paddingTop = list.style.paddingBottom = ''
    },
    init = (count) => {
      size = count
      view.scrollTop = 0
      if (size <= VIRTUAL_THRESHOLD) {
        if (rows) clear()
        return render(0, size)
      }
      $toggle(list, 'VirtualList', true)
      reset()
      sync()
    },
    reveal = (idx, block = 'nearest') => {
      if (idx < 0 || idx >= size) return
      if (rows) {
        if (width !== list.clientWidth) reset()
        const row = Math.floor(idx / cols)
        if (row < first || row >= end || first < 0) {
          const top = rows.position(row),
            bottom = rows.position(row + 1) - gap
          view.scrollTop = Math.max(
            0,
            block === 'center'
              ? (top + bottom - height()) / 2
              : top < view.scrollTop
                ? top
                : bottom - height()
          )
          sync()
        }
      }
      $reveal(view, list.children[idx - (rows ? first * cols : 0)], block)
    },
    resize = () => sync(true),
    unmount = $un(
      [$on(view, 'scroll', () => sync()), resizeBind(resize, view, list)],
      clear
    )
  return { init, reveal, unmount }
}
