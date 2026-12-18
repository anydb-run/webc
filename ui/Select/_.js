import './_.styl'
import '../Lg/_.js'
import { cycleIndex, verticalStep } from '../key/_.js'
import {
  $add,
  $attr,
  $btn,
  $clear,
  $div,
  $on,
  $reveal,
  $span,
  $txt,
  $unRoot
} from '../dom/_.js'
import { choiceBind, onOption } from '../dom/choice.js'
import dropPanel from '../dropPanel/_.js'
import { optionNew } from './option.js'

// Option tuple: [value, label, meta?]; meta is a muted trailing hint
export default (dom, onChange) => {
  let item_li = []
  const root = $div('Select'),
    trig = $btn('Val'),
    text = $span('ValTxt LgEllipsis'),
    menu = $div('SelMenu LgPanel'),
    panel = dropPanel(root, trig, menu),
    position = (idx) => {
      menu.style.minWidth = trig.getBoundingClientRect().width + 'px'
      panel.open()
      $reveal(menu, menu.children[idx])
    },
    choice = choiceBind(menu, (_, idx) => {
      $txt(text, item_li[idx][1])
      if (panel.isOpen()) position(idx)
    }),
    open = () => position(choice.current),
    getVal = () => item_li[choice.current]?.[0] ?? '',
    setVal = (value, notify = false) => {
      if (choice.select(value) && notify) onChange?.(value)
    },
    init = (next_li, value = getVal()) => {
      $clear(menu)
      item_li = next_li
      trig.disabled = !item_li.length
      if (trig.disabled) {
        panel.close()
        $txt(text, '')
      }
      for (const item of item_li) $add(menu, optionNew(item))
      choice.init(item_li, value)
    },
    pick = (idx) => setVal(item_li[idx][0], true)

  trig.disabled = true
  $attr(trig, 'aria-haspopup', 'listbox')
  $attr(menu, 'role', 'listbox')
  $add(trig, text)
  $add(root, trig, menu)
  $add(dom, root)

  const unmount = $unRoot(root, [
    panel.unmount,
    onOption(menu, (idx, event) => {
      event.stopPropagation()
      panel.dismiss()
      pick(idx)
    }),
    $on(trig, 'tap', (event) => {
      event.stopPropagation()
      if (panel.isOpen()) panel.close()
      else open()
    }),
    $on(trig, 'keydown', (event) => {
      const delta = verticalStep(event)
      if (!delta) return
      if (!panel.isOpen()) return open()
      pick(cycleIndex(choice.current, delta, item_li.length))
    })
  ])
  return { init, setVal, getVal, unmount }
}
