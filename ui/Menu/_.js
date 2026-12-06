import './_.styl'
import '../Lg/_.js'
import { $a, $add, $attr, $div, $on, $rm, $toggle, $txt } from '@webc.site/web'

const C_ROOT = 'Menu',
  C_HEAD = 'MenuHead',
  C_LIST = 'MenuList',
  C_ITEM = 'MenuItem',
  C_ACTIVE = 'A',
  hasClass = (el, cls) =>
    String(el?.className || '')
      .split(/\s+/)
      .includes(cls),
  findChildByClass = (root, cls) => {
    for (const child of root?.children || []) {
      if (hasClass(child, cls)) return child
    }
    return null
  },
  readDomItems = (list_el) => {
    const out_li = []
    for (const child of list_el?.children || []) {
      const href =
          child.getAttribute?.('href') ?? child.attrs?.get?.('href') ?? '',
        label = child.textContent ?? '',
        active = hasClass(child, C_ACTIVE)
      out_li.push([label, href, active, 2, child])
    }
    return out_li
  },
  bindMenu = (list_el, init_li, onPick) => {
    let item_li = init_li,
      un_li = [],
      mounted = true

    const clearLinks = () => {
        un_li.forEach((un) => un())
        un_li = []
      },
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
        clearLinks()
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
        clearLinks()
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
      unmount: () => {
        if (!mounted) return
        mounted = false
        clearLinks()
      }
    }
  }

// Hydrate pre-rendered SSG Menu markup without rebuilding DOM nodes and return [setActive, unmount]
export const menuHydrate = (root, onPick = null) => {
  if (!root) return [() => {}, () => {}]
  const list_el = findChildByClass(root, C_LIST)
  if (!list_el) return [() => {}, () => {}]
  const ctrl = bindMenu(list_el, readDomItems(list_el), onPick)
  return [ctrl.setActive, ctrl.unmount]
}

// Mount sticky frosted-glass vertical Menu panel and return [setItems, setActive, unmount]
export default (dom, title = '', item_li = [], onPick = null) => {
  const root = $div(C_ROOT),
    list_el = $div(C_LIST)

  if (title) {
    const head = $div(C_HEAD)
    $txt(head, title)
    $add(root, head)
  }
  $add(root, list_el)
  $add(dom, root)

  const ctrl = bindMenu(list_el, [], onPick)
  ctrl.setItems(item_li)

  const unmount = () => {
    ctrl.unmount()
    $rm(dom, root)
  }

  return [ctrl.setItems, ctrl.setActive, unmount]
}
