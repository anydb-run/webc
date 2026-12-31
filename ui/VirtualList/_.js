import './_.styl'
import { $on, $reveal, $revealBy, $toggle, $un } from '../dom/_.js'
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
    first = 0,
    end = 0
  // Grid cells stretch to the tallest item. Sample just the first cell of each row.
  const measureMounted = () => {
      const { children } = list
      for (let i = 0; i < children.length; i += cols)
        rows.measure(
          first + i / cols,
          children[i].getBoundingClientRect().height
        )
    },
    reset = (preserve = false) => {
      const old_width = width,
        old_cols = cols,
        previous = rows
      width = list.clientWidth
      if (grid && width) {
        const style = getComputedStyle(list)
        cols = style.gridTemplateColumns.split(' ').length
        gap = parseFloat(style.rowGap) || 0
      }
      const keep = preserve && width === old_width && cols === old_cols
      rows = rowIndex(
        Math.ceil(size / cols),
        estimate,
        gap,
        keep ? previous?.heights() : null
      )
      first = end = 0
      if (preserve && !previous) measureMounted()
    },
    height = () => view.clientHeight || INITIAL_ROWS * estimate,
    sync = (measure = false, allow_bottom = true) => {
      if (!rows) return
      if (width !== list.clientWidth) reset()
      else if (measure) measureMounted()
      const top = Math.max(0, view.scrollTop),
        anchor = rows.rowAt(top),
        start = Math.max(0, anchor - BUFFER),
        stop = Math.min(rows.count, rows.rowAt(top + height()) + BUFFER + 1),
        changed = start !== first || stop !== end
      if (!changed && !measure) return
      const bottom =
        allow_bottom &&
        top > 0 &&
        Math.abs(view.scrollHeight - view.clientHeight - top) < 1
      if (changed) {
        first = start
        end = stop
        render(first * cols, Math.min(size, end * cols))
      }

      const before = rows.position(anchor)
      if (changed) measureMounted()
      const total_h = rows.position(rows.count)
      list.style.paddingTop = rows.position(first) + 'px'
      list.style.paddingBottom = total_h - rows.position(end) + 'px'
      // Removing children may temporarily clamp scrollTop before padding catches up.
      view.scrollTop = bottom
        ? total_h - view.clientHeight
        : top + rows.position(anchor) - before
    },
    clear = () => {
      rows = null
      $toggle(list, 'VirtualList', false)
      list.style.paddingTop = list.style.paddingBottom = ''
    },
    init = (count, reset_scroll = true) => {
      size = count
      if (reset_scroll) view.scrollTop = 0
      if (size <= VIRTUAL_THRESHOLD) {
        if (rows) clear()
        return render(0, size)
      }
      $toggle(list, 'VirtualList', true)
      reset(!reset_scroll)
      sync(false, reset_scroll)
    },
    reveal = (idx, block) => {
      if (idx < 0 || idx >= size) return
      if (rows) {
        if (width !== list.clientWidth) reset()
        const row = Math.floor(idx / cols)
        if (row < first || row >= end) {
          const top = view.scrollTop
          $revealBy(
            view,
            rows.position(row) - top,
            rows.position(row + 1) - gap - top - height(),
            block
          )
          sync()
        }
      }
      $reveal(view, list.children[idx - (rows ? first * cols : 0)], block)
    },
    unmount = $un(
      [
        $on(view, 'scroll', () => sync()),
        resizeBind(() => sync(true), view, list)
      ],
      clear
    )
  return { init, reveal, unmount }
}
