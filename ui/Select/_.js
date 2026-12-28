import './_.styl'
import '../Lg/_.js'
import { cycleIndex, verticalStep } from '../key/_.js'
import {
  $add,
  $btn,
  $clear,
  $div,
  $on,
  $one,
  $un,
  $reveal,
  $span,
  $txt,
  $unRoot
} from '../dom/_.js'
import { choiceBind, onOption } from '../dom/choice.js'
import dropPanel from '../dropPanel/_.js'
import { panelLink } from '../dropPanel/trigger.js'
import { optionNew, optionRead } from './option.js'

const bind = (root, trig, text, menu, onChange) => {
  let item_li = []
  const panel = dropPanel(root, trig, menu),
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
    sync = (next_li, value = getVal()) => {
      item_li = next_li
      trig.disabled = !item_li.length
      if (trig.disabled) {
        panel.close()
        $txt(text, '')
      }
      choice.init(item_li, value)
    },
    pick = (idx) => setVal(item_li[idx][0], true)

  panelLink(trig, menu, 'listbox')
  const unmount = $un([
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
  return [sync, setVal, getVal, unmount]
}

// Keep the template's nodes alive across keyed list and language updates.
export const selectHydrate = (root, onChange) => {
  const menu = $one(root, 'SelMenu'),
    [sync, , getVal, unmount] = bind(
      root,
      $one(root, 'Val'),
      $one(root, 'ValTxt'),
      menu,
      onChange
    )
  return [(value) => sync(optionRead(menu), value), getVal, unmount]
}

export default (dom, onChange) => {
  const root = $div('Select'),
    trig = $btn('Val LgChevron'),
    text = $span('ValTxt LgEllipsis'),
    menu = $div('SelMenu LgPanel'),
    [sync, setVal, getVal, drop] = bind(root, trig, text, menu, onChange),
    init = (items, value) => {
      $clear(menu)
      for (const item of items) $add(menu, optionNew(item))
      sync(items, value)
    }
  trig.disabled = true
  $add(trig, text)
  $add(root, trig, menu)
  $add(dom, root)
  return { init, setVal, getVal, unmount: $unRoot(root, [drop]) }
}
