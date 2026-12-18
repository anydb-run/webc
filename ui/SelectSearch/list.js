import {
  $add,
  $attr,
  $div,
  $on,
  $rm,
  $span,
  $trimChildren,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import { onOption } from '../dom/choice.js'
import { cycleIndex } from '../key/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'
import VirtualList from '../VirtualList/_.js'

// The highlighted option can differ from the committed value while editing.
export default (menu, input, empty, onPick) => {
  let active = -1,
    start = 0,
    selected,
    at,
    size = 0
  const visible = [],
    [list, sync, drop] = Scroll(menu, 'v', 'Fit'),
    { children } = list,
    mark = () => {
      const opt = children[active - start]
      if (opt) $attr(opt, 'aria-selected', 'true')
      if (input.getAttribute('aria-expanded') === 'true')
        $attr(input, 'aria-activedescendant', opt ? opt.id : null)
    },
    windowList = VirtualList(scrollView(list), list, 40, (from, to) => {
      start = from
      for (let idx = from; idx < to; ++idx) {
        const i = idx - from,
          item = at(idx),
          [value, name, meta] = item,
          opt = children[i] ?? $div('SelectSearchOption LgOption')
        if (!opt.parentNode) {
          $attr(opt, 'role', 'option')
          $add(list, opt)
        }
        opt.id = menu.id + '-' + idx
        $attr(opt, 'aria-posinset', String(idx + 1))
        $attr(opt, 'aria-setsize', String(size))
        $attr(opt, 'aria-selected', String(active === idx))
        $toggle(opt, 'Chosen', selected === item)
        if (visible[i] === item) continue
        visible[i] = item
        $attr(opt, 'data-val', value)
        const old = opt.children[0]
        $txt(opt, name)
        if (meta) {
          const code = old ?? $span()
          $txt(code, meta)
          $attr(code, 'dir', 'ltr')
          $add(opt, code)
        } else if (old) $rm(old)
      }
      $trimChildren(list, to - from)
      visible.length = to - from
      mark()
    }),
    highlight = (idx, block = 'nearest') => {
      const prev = children[active - start]
      if (prev) $attr(prev, 'aria-selected', 'false')
      active = idx
      windowList.reveal(idx, block)
      mark()
    },
    render = (itemAt, count, chosen) => {
      if (empty.parentNode) $rm(empty)
      at = itemAt
      size = count
      selected = chosen
      active = -1
      windowList.init(size)
      if (!size) $add(list, empty)
    },
    position = (idx) => {
      sync()
      highlight(size ? Math.max(idx, 0) : -1, 'center')
    },
    step = (delta) => {
      if (size) highlight(cycleIndex(active, delta, size))
    },
    pick = (idx = active) => {
      if (idx >= 0 && idx < size) onPick(at(idx))
    },
    unmount = $un([
      windowList.unmount,
      drop,
      $on(menu, 'mousedown', (event) => event.preventDefault()),
      onOption(list, (idx) => pick(start + idx))
    ])
  return { render, position, step, pick, unmount }
}
