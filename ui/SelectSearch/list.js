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
import Scroll, { scrollView } from '../Scroll/_.js'
import cursorBind from '../VirtualList/cursor.js'

// The highlighted option can differ from the committed value while editing.
export default (menu, input, empty, isOpen, onPick) => {
  let selected, active
  const visible = [],
    [list, sync, drop] = Scroll(menu, 'v', 'Fit'),
    { children } = list,
    mark = (index) => {
      const next = children[index]
      if (active !== next) {
        if (active) $attr(active, 'aria-selected', 'false')
        if (next) $attr(next, 'aria-selected', 'true')
        active = next
      }
      if (isOpen()) $attr(input, 'aria-activedescendant', active?.id)
    },
    rows = (from, to, at, size) => {
      for (let idx = from; idx < to; ++idx) {
        const i = idx - from,
          item = at(idx),
          [value, name, meta] = item,
          opt = children[i] ?? $div('SelectSearchOption LgOption')
        if (!opt.parentNode) {
          $attr(opt, 'role', 'option')
          $attr(opt, 'aria-selected', 'false')
          $add(list, opt)
        }
        opt.id = menu.id + '-' + idx
        $attr(opt, 'aria-posinset', idx + 1)
        $attr(opt, 'aria-setsize', size)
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
    },
    cursor = cursorBind(scrollView(list), list, 40, rows, mark, onPick),
    render = (at, count, chosen, index) => {
      $rm(empty)
      selected = chosen
      cursor.init(at, count, index)
      if (!count) $add(list, empty)
    },
    position = () => {
      sync()
      cursor.reveal('center')
    },
    unmount = $un([
      drop,
      cursor.unmount,
      $on(menu, 'mousedown', (event) => event.preventDefault()),
      onOption(list, cursor.pick)
    ])
  return { render, position, onKey: cursor.onKey, unmount }
}
