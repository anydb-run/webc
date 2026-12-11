import './_.styl'
import '../Lg/_.js'
import {
  $a,
  $add,
  $attr,
  $b,
  $div,
  $on,
  $rm,
  $toggle,
  $txt,
  $un,
  $unClear
} from '../dom/_.js'

const C_LIST = 'CardLi',
  C_CARD = 'Card',
  C_ACTIVE = 'A',
  C_NAME = 'Name',
  C_BRIEF = 'Brief',
  cardMake = (name, brief = '', href = '') => {
    const el = href ? $a(C_CARD) : $b(C_CARD),
      name_el = $div(C_NAME),
      brief_el = $div(C_BRIEF)
    if (href) $attr(el, 'href', href)
    $txt(name_el, name || '')
    $txt(brief_el, brief || '')
    $add(el, name_el)
    if (brief) $add(el, brief_el)
    return el
  }

// Mount a single glassmorphic card and return unmount callback
export const cardOne = (
  dom,
  name,
  { brief = '', href = '', onTap = null } = {}
) => {
  const el = cardMake(name, brief, href)
  $add(dom, el)
  return $un(onTap ? [$on(el, 'tap', onTap)] : [], () => $rm(dom, el))
}

// Mount a responsive glassmorphic card grid and return [setList, setActive, unmount]
export default (dom, item_li = [], { onPick = null } = {}) => {
  const list_el = $div(C_LIST)
  $add(dom, list_el)

  let card_el_li = [],
    un_li = [],
    active_idx = -1

  const clear = () => {
      $unClear(un_li)
      card_el_li.forEach((el) => $rm(list_el, el))
      card_el_li = []
    },
    setActive = (idx = -1) => {
      active_idx = idx
      card_el_li.forEach((el, i) => {
        $toggle(el, C_ACTIVE, i === active_idx)
      })
    },
    setList = (next_li = []) => {
      const prev_idx = active_idx
      clear()
      active_idx = prev_idx >= 0 && prev_idx < next_li.length ? prev_idx : -1
      next_li.forEach((item, i) => {
        const [name, brief = '', href = ''] = item,
          el = cardMake(name, brief, href)
        if (i === active_idx) $toggle(el, C_ACTIVE, true)
        $add(list_el, el)
        card_el_li.push(el)

        if (onPick) {
          un_li.push(
            $on(el, 'tap', (e) => {
              if (href) e?.preventDefault?.()
              setActive(i)
              onPick(item, i)
            })
          )
        }
      })
    }

  setList(item_li)

  return [
    setList,
    setActive,
    $un([], () => {
      clear()
      $rm(dom, list_el)
    })
  ]
}
