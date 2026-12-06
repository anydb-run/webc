import './_.styl'
import { $a, $add, $attr, $b, $cls, $div, $on, $rm, $txt } from '@webc.site/web'

const C_LIST = 'CardLi',
  C_CARD = 'Card',
  C_ACTIVE = 'A',
  C_NAME = 'Name',
  C_BRIEF = 'Brief'

// Mount a single glassmorphic card and return unmount callback
export const cardOne = (dom, name, brief = '', href = '', onTap) => {
  const el = href ? $a(C_CARD) : $b(C_CARD),
    name_el = $div(C_NAME),
    brief_el = $div(C_BRIEF)

  if (href) $attr(el, 'href', href)
  $txt(name_el, name || '')
  $txt(brief_el, brief || '')
  $add(el, name_el)
  if (brief) $add(el, brief_el)
  $add(dom, el)

  const un_tap = onTap ? $on(el, 'tap', onTap) : null

  let mounted = true
  return () => {
    if (!mounted) return
    mounted = false
    un_tap?.()
    $rm(dom, el)
  }
}

// Mount a responsive glassmorphic card grid and return [setList, unmount, setActive]
export default (dom, item_li = [], onPick) => {
  const list_el = $div(C_LIST)
  $add(dom, list_el)

  let card_el_li = [],
    un_li = [],
    active_idx = -1

  const clear = () => {
      un_li.forEach((un) => un())
      card_el_li.forEach((el) => $rm(list_el, el))
      un_li = []
      card_el_li = []
    },
    setActive = (idx = -1) => {
      active_idx = idx
      card_el_li.forEach((el, i) => {
        $cls(el, i === active_idx ? C_CARD + ' ' + C_ACTIVE : C_CARD)
      })
    },
    setList = (next_li = []) => {
      clear()
      active_idx = -1
      next_li.forEach((item, i) => {
        const [name, brief = '', href = ''] = item,
          el = href ? $a(C_CARD) : $b(C_CARD),
          name_el = $div(C_NAME),
          brief_el = $div(C_BRIEF)

        if (href) $attr(el, 'href', href)
        $txt(name_el, name || '')
        $txt(brief_el, brief || '')
        $add(el, name_el)
        if (brief) $add(el, brief_el)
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

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    clear()
    $rm(dom, list_el)
  }

  return [setList, unmount, setActive]
}
