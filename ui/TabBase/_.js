import './_.styl'
import '../Lg/_.js'
import {
  $add,
  $attr,
  $b,
  $btn,
  $div,
  $span,
  $txt,
  $unPush,
  $unRoot
} from '../dom/_.js'
import { choiceBind, onOption } from '../dom/choice.js'
import { cycleIndex, horizontalStep } from '../key/_.js'

// onSelect synchronizes dependent views even for silent changes.
export default (dom, item_li, active_val, onChange, onSelect) => {
  const nav = $div('TabNav'),
    un_li = [],
    choice = choiceBind(nav, onSelect, (btn, on) =>
      $attr(btn, 'tabindex', on ? 0 : -1)
    ),
    setVal = (value, notify = true, keyboard = false) => {
      if (choice.select(value) && notify) onChange?.(value, keyboard)
    },
    setLabels = (label_li) => {
      label_el_li.forEach((label, idx) => {
        if (label_li[idx] !== undefined) $txt(label, label_li[idx])
      })
    },
    keydown = (idx, event) => {
      if (
        event.target !== nav.children[idx] ||
        event.isComposing ||
        event.defaultPrevented
      )
        return
      const { key } = event
      let next
      if (key === 'Home' || key === 'End') {
        event.preventDefault()
        next = key === 'Home' ? 0 : item_li.length - 1
      } else {
        const delta = horizontalStep(event)
        if (!delta) return
        next = cycleIndex(idx, delta, item_li.length)
      }
      nav.children[next].focus()
      setVal(item_li[next][0], true, true)
    }
  $attr(nav, 'role', 'tablist')
  $add(dom, nav)
  const label_el_li = item_li.map(([, text = '', render]) => {
    const btn = render ? $b('TabBtn') : $btn('TabBtn'),
      label = render ? $span() : btn
    $attr(btn, 'role', 'tab')
    $txt(label, text)
    if (render) {
      $add(btn, label)
      $unPush(un_li, render(btn, label))
    }
    $add(nav, btn)
    return label
  })
  un_li.push(
    onOption(nav, (idx) => setVal(item_li[idx][0])),
    onOption(nav, keydown, 'keydown')
  )
  choice.init(item_li, active_val)

  return { nav, setVal, setLabels, unmount: $unRoot(nav, un_li) }
}
