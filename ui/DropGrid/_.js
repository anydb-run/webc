import { cycleIndex } from '../key/_.js'
import './_.styl'
import { dropMount } from '../DropMenu/_.js'
import fitGrid from './grid.js'

const nextRow = (buttons, i, delta) => {
  const cols = buttons.findIndex(
    (btn) => btn.offsetTop !== buttons[0].offsetTop
  )
  if (cols < 0) return cycleIndex(i, delta, buttons.length)
  const rows = Math.ceil(buttons.length / cols),
    row = cycleIndex(Math.floor(i / cols), delta, rows)
  return Math.min(row * cols + (i % cols), buttons.length - 1)
}

export default (dom, item_li, cls = 'BtnC') => {
  const [init, , drop] = dropMount(
    dom,
    item_li,
    cls,
    'DropGrid',
    fitGrid,
    nextRow
  )
  return [init, drop]
}
