import { $add, $div, $get, $has, $un } from '../dom/_.js'
import { anchorList, anchorMake } from '../dom/anchor.js'
import Side from '../Side/_.js'

// The bar is the source of truth, including after an in-place template patch.
export default (host, list, onPick, direction) => {
  const box = $div('NavDrawer'),
    side = Side(
      host,
      (body) => $add(body, box),
      direction === 'rtl' ? 'right' : 'left'
    ),
    [render, un_links] = anchorList(
      box,
      (el) =>
        anchorMake(
          'NavLink BtnP',
          $get(el, 'href'),
          $has(el, 'A'),
          el.textContent
        ),
      onPick,
      side.close
    ),
    open = () => {
      render(list.children)
      side.open()
    }
  return [open, $un([un_links], side.unmount)]
}
