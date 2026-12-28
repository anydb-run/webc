import './_.styl'
import { $add, $div, $unPush, $unRoot } from '../dom/_.js'
import { activeSwap } from '../dom/choice.js'
import { storeRead, storeWrite } from '../store/_.js'
import TabBase from '../TabBase/_.js'

export default (
  dom,
  item_li,
  active_val = '',
  onChange,
  store_key = '',
  lazy = false
) => {
  const root = $div('Tab'),
    pending = item_li.map(([, , render]) => render),
    panels = pending.some(Boolean) ? $div('Panels') : null,
    un_li = [],
    mount = (idx) => {
      const render = pending[idx]
      if (!render) return
      pending[idx] = null
      $unPush(un_li, render(panels.children[idx]))
    },
    saved = storeRead(store_key),
    initial =
      store_key && item_li.some(([value]) => value === saved)
        ? saved
        : active_val,
    select = (value, idx, prev) => {
      if (panels) {
        activeSwap(panels.children, prev, idx)
        if (prev < 0) $add(root, panels)
        if (lazy) mount(idx)
      }
      storeWrite(store_key, value)
    }

  $add(dom, root)
  if (panels) {
    item_li.forEach(() => $add(panels, $div('Panel')))
  }
  const { setVal, setLabels, unmount } = TabBase(
    root,
    item_li.map(([value, label, , render]) => [value, label, render]),
    initial,
    (value) => onChange?.(value),
    select
  )
  un_li.push(unmount)
  if (panels && !lazy) item_li.forEach((_, idx) => mount(idx))
  return [setVal, setLabels, $unRoot(root, un_li)]
}
