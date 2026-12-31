import './_.styl'
import '../Lg/_.js'
import { activeSwap, onOption } from '../dom/choice.js'
import {
  $a,
  $add,
  $attr,
  $b,
  $div,
  $ins,
  $on,
  $rm,
  $trimChildren,
  $txt,
  $unRoot
} from '../dom/_.js'

const C_LIST = 'CardLi',
  C_CARD = 'Card',
  C_NAME = 'Name',
  C_BRIEF = 'Brief',
  cardUpdate = (el, name, brief, href) => {
    if (href && el.getAttribute('href') !== href) $attr(el, 'href', href)
    const [title, desc] = el.children
    if (title.textContent !== name) $txt(title, name)
    if (!brief) {
      if (desc) $rm(desc)
      return
    }
    if (desc?.textContent === brief) return
    const label = desc ?? $div(C_BRIEF)
    $txt(label, brief)
    if (!desc) $add(el, label)
  },
  cardMake = (name, brief, href) => {
    const el = href ? $a(C_CARD) : $b(C_CARD)
    $add(el, $div(C_NAME))
    cardUpdate(el, name, brief, href)
    return el
  }

// Mount a single glassmorphic card and return unmount callback
export const cardOne = (dom, name, brief = '', href = '', onTap) => {
  const el = cardMake(name, brief, href)
  $add(dom, el)
  return $unRoot(el, onTap ? [$on(el, 'tap', onTap)] : [])
}

export default (dom, onPick) => {
  const list_el = $div(C_LIST)
  $add(dom, list_el)

  let items = [],
    active_idx = -1

  const setActive = (idx = -1) => {
      if (idx === active_idx) return
      active_idx = activeSwap(list_el.children, active_idx, idx) ? idx : -1
    },
    init = (next_li, idx = active_idx) => {
      setActive()
      items = next_li
      const { children } = list_el
      next_li.forEach(([name, brief = '', href = ''], i) => {
        const el = children[i]
        if (!el) return $add(list_el, cardMake(name, brief, href))
        if (!!href !== (el.tagName === 'A')) {
          const next = cardMake(name, brief, href)
          $ins(list_el, next, el)
          $rm(el)
          return
        }
        cardUpdate(el, name, brief, href)
      })
      $trimChildren(list_el, items.length)
      setActive(idx)
    },
    un_li = []
  if (onPick)
    un_li.push(
      onOption(list_el, (idx, event) => {
        const item = items[idx]
        if (item[2]) event.preventDefault()
        setActive(idx)
        onPick(item, idx)
      })
    )
  return [init, setActive, $unRoot(list_el, un_li)]
}
