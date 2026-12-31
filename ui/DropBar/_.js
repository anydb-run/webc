import './_.styl'
import resizeBind from '../dom/resize.js'
import DropGrid from '../DropGrid/_.js'
import {
  $add,
  $div,
  $iconBtn,
  $join,
  $label,
  $on,
  $one,
  $rm,
  $unRoot
} from '../dom/_.js'

export default (dom, item_li, cls = '') => {
  const row = $div($join('DropBar', cls)),
    un_li = [],
    button_li = item_li.map(([click, icon]) => {
      const btn = $iconBtn($join('BtnC', icon))
      un_li.push($on(btn, 'tap', click))
      return btn
    })
  let count = button_li.length,
    title,
    labels,
    initGrid,
    drop
  const sync = () => {
      if (initGrid && labels) initGrid(title, labels.slice(count))
    },
    init = (name, label_li, aria_li = label_li) => {
      title = name
      labels = label_li
      button_li.forEach((btn, i) => $label(btn, aria_li[i]))
      sync()
    },
    resize = ([entry]) => {
      const width = entry.contentRect.width,
        gap = parseFloat(getComputedStyle(row).columnGap),
        size = $one(row, 'BtnC').offsetWidth
      if (!width || !size) return
      const slots = Math.floor((width + gap) / (size + gap)),
        next =
          slots >= button_li.length ? button_li.length : Math.max(0, slots - 1)
      if (next === count) return
      drop?.()
      initGrid = drop = undefined
      for (let i = next; i < count; ++i) $rm(button_li[i])
      for (let i = count; i < next; ++i) $add(row, button_li[i])
      count = next
      if (count === button_li.length) return
      ;[initGrid, drop] = DropGrid(row, item_li.slice(count))
      sync()
    }
  $add(row, ...button_li)
  $add(dom, row)
  if (count > 1) un_li.push(() => drop?.(), resizeBind(resize, row))
  return [init, $unRoot(row, un_li)]
}
