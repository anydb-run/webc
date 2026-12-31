import './_.styl'
import { $attr } from '../dom/_.js'
import { dropMount } from '../DropMenu/_.js'

export default (dom, pick_li, cls = 'BtnIco') => {
  let selected = 0
  const select = (idx) => {
      if (selected === idx) return
      $attr(buttons[selected], 'aria-checked', 'false')
      selected = idx
      $attr(buttons[idx], 'aria-checked', 'true')
    },
    item_li = pick_li.map((pick, idx) => [
      () => {
        select(idx)
        pick()
      }
    ]),
    [labels, buttons, drop] = dropMount(dom, item_li, cls, 'DropChoice'),
    init = (name, label_li, idx = selected) => {
      select(idx)
      labels(name, label_li)
    }
  buttons.forEach((btn, idx) => {
    $attr(btn, 'role', 'menuitemradio')
    $attr(btn, 'aria-checked', String(idx === selected))
  })
  return [init, drop]
}
