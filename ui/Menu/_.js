import './_.styl'
import '../Lg/_.js'
import {
  $a,
  $add,
  $attr,
  $div,
  $get,
  $has,
  $ins,
  $on,
  $one,
  $rm,
  $toggle,
  $txt,
  $un,
  $unClear
} from '../dom/_.js'

const C_ROOT = 'Menu',
  C_HEAD = 'MenuHead',
  C_LIST = 'MenuList',
  C_ITEM = 'MenuItem',
  C_ACTIVE = 'A',
  readDomItems = (list_el) =>
    [...(list_el?.children || [])].map((child) => [
      child.textContent ?? '',
      $get(child, 'href'),
      $has(child, C_ACTIVE),
      2,
      child
    ]),
  bindMenu = (list_el, init_li, onPick) => {
    let item_li = init_li
    const un_li = [],
      setActive = (idx_or_href) => {
        item_li = item_li.map(([label, href, , level, el], idx) => {
          const active =
            typeof idx_or_href === 'number'
              ? idx === idx_or_href
              : href === idx_or_href
          if (el) $toggle(el, C_ACTIVE, active)
          return [label, href, active, level, el]
        })
      },
      wireItems = () => {
        $unClear(un_li)
        if (!onPick) return
        item_li.forEach(([label, href, , , el], idx) => {
          if (!el) return
          un_li.push(
            $on(el, 'tap', (e) => {
              e?.preventDefault?.()
              setActive(idx)
              onPick(href, idx, label)
            })
          )
        })
      },
      setItems = (next_li = []) => {
        $unClear(un_li)
        item_li.forEach(([, , , , el]) => {
          if (el) $rm(list_el, el)
        })
        item_li = next_li.map(
          ([label, href = '', active = false, level = 2]) => {
            const cls =
                C_ITEM +
                (level > 2 ? ' L' + level : '') +
                (active ? ' ' + C_ACTIVE : ''),
              a = $a(cls)
            if (href) $attr(a, 'href', href)
            $txt(a, label)
            $add(list_el, a)
            return [label, href, Boolean(active), level, a]
          }
        )
        wireItems()
      }

    wireItems()

    return {
      setItems,
      setActive,
      unmount: $un(un_li)
    }
  }

// Hydrate pre-rendered SSG Menu markup without rebuilding DOM nodes and return [setActive, unmount]
export const menuHydrate = (root, { onPick = null } = {}) => {
  if (!root) return [() => {}, () => {}]
  const list_el = $one(root, C_LIST)
  if (!list_el) return [() => {}, () => {}]
  const ctrl = bindMenu(list_el, readDomItems(list_el), onPick)
  return [ctrl.setActive, ctrl.unmount]
}

// Mount sticky frosted-glass vertical Menu panel and return { setItems, setActive, setTitle, root, unmount }
export default (
  dom,
  title = '',
  item_li = [],
  { onPick = null, cls = '' } = {}
) => {
  const root = $div(cls ? C_ROOT + ' ' + cls : C_ROOT),
    list_el = $div(C_LIST)

  let head = null
  const setTitle = (next_title = '') => {
    if (!next_title) {
      if (head) {
        $rm(root, head)
        head = null
      }
      return
    }
    if (!head) {
      head = $div(C_HEAD)
      $ins(root, head, list_el)
    }
    $txt(head, next_title)
  }

  $add(root, list_el)
  setTitle(title)
  $add(dom, root)

  const ctrl = bindMenu(list_el, [], onPick)
  ctrl.setItems(item_li)

  return {
    root,
    setItems: ctrl.setItems,
    setActive: ctrl.setActive,
    setTitle,
    unmount: $un([ctrl.unmount], () => $rm(dom, root))
  }
}
