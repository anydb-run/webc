import './_.styl'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $btn,
  $div,
  $get,
  $has,
  $label,
  $on,
  $one,
  $rm,
  $root,
  $span,
  $toggle,
  $txt,
  $un,
  $unClear
} from '../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Side from '../Side/_.js'

const C_ROOT = 'NavMenu',
  C_BTN = 'BtnC NavMenuBtn',
  C_ICO = 'Ico',
  C_LIST = 'NavList',
  C_DRAWER = 'NavDrawer',
  C_LINK = 'NavLink',
  C_PILL = 'NavLink BtnP',
  C_ACTIVE = 'A',
  // Item tuple: [label, href, active, el]
  I_LABEL = 0,
  I_HREF = 1,
  // Build a link element, appended to parent, with optional href and active mark
  linkAdd = (parent, cls, label, href, active) => {
    const a = $a(active ? cls + ' ' + C_ACTIVE : cls)
    if (href) $attr(a, 'href', href)
    $txt(a, label)
    $add(parent, a)
    return a
  },
  // Active predicate by index (number) or by href (string)
  activeOf = (key) =>
    typeof key === 'number' ? (_, idx) => idx === key : (href) => href === key,
  readDomItems = (list_el) =>
    [...(list_el?.children || [])].map((child) => [
      child.textContent ?? '',
      $get(child, 'href'),
      $has(child, C_ACTIVE),
      child
    ]),
  bindMenu = (root, btn, list_el, pop_dom, init_li, onPick) => {
    const host = pop_dom || root
    let item_li = init_li,
      side_inst = null

    const link_un_li = [],
      drawer_un_li = [],
      pick = (idx) => {
        const picked = item_li[idx]
        if (picked && onPick) onPick(picked[I_HREF], idx, picked[I_LABEL])
      },
      renderDrawer = (body, close) => {
        $unClear(drawer_un_li)
        const box = $div(C_DRAWER)
        $add(body, box)
        item_li.forEach(([label, href, active, el], idx) => {
          const a = linkAdd(
            box,
            C_LINK,
            el?.textContent ?? label,
            (el ? $get(el, 'href') : '') || href,
            active
          )
          drawer_un_li.push(
            $on(a, 'tap', (e) => {
              close()
              if (onPick) {
                e?.preventDefault?.()
                pick(idx)
              }
            })
          )
        })
        return () => {
          $unClear(drawer_un_li)
          $rm(body, box)
        }
      },
      resetDrawer = () => {
        side_inst?.unmount()
        side_inst = null
      },
      wireExistingLinks = () => {
        $unClear(link_un_li)
        if (!onPick) return
        item_li.forEach(([, , , el], idx) => {
          if (!el) return
          link_un_li.push(
            $on(el, 'tap', (e) => {
              e?.preventDefault?.()
              pick(idx)
            })
          )
        })
      },
      renderBar = (next_li) => {
        $unClear(link_un_li)
        item_li.forEach(([, , , el]) => el && $rm(list_el, el))
        item_li = next_li.map(([label, href, active]) => [
          label,
          href,
          Boolean(active),
          linkAdd(list_el, C_PILL, label, href, active)
        ])
        wireExistingLinks()
        resetDrawer()
      },
      setActive = (key) => {
        const isActive = activeOf(key)
        item_li = item_li.map(([label, href, , el], idx) => {
          const active = isActive(href, idx)
          if (el) $toggle(el, C_ACTIVE, active)
          return [label, href, active, el]
        })
        resetDrawer()
      },
      openMenu = () => {
        if (!side_inst) side_inst = Side(host, renderDrawer, { side: 'left' })
        side_inst.open()
      }

    wireExistingLinks()

    return {
      renderBar,
      setActive,
      openMenu,
      unmount: $un([
        () => $unClear(link_un_li),
        () => $unClear(drawer_un_li),
        $on(btn, 'tap', openMenu),
        $i18n((menu) => $label(btn, menu)),
        () => side_inst?.unmount()
      ])
    }
  }

// Hydrate pre-rendered Pug NavMenu element cleanly without rebuilding DOM links
export const navMenuHydrate = (
  root,
  { pop_dom = null, onPick = null } = {}
) => {
  if (!root) return () => {}
  const btn = $one(root, 'NavMenuBtn'),
    list_el = $one(root, C_LIST)
  if (!btn || !list_el) return () => {}
  const ctrl = bindMenu(
    root,
    btn,
    list_el,
    pop_dom || $root(),
    readDomItems(list_el),
    onPick
  )
  return ctrl.unmount
}

// Mount responsive pill navbar links (>700px) and mobile hamburger drawer (<=700px)
export default (dom, item_li = [], { pop_dom = null, onPick = null } = {}) => {
  const root = $div(C_ROOT),
    btn = $btn(C_BTN),
    ico = $span(C_ICO),
    list_el = $div(C_LIST)

  $add(btn, ico)
  $add(root, btn, list_el)
  $add(dom, root)

  const ctrl = bindMenu(root, btn, list_el, pop_dom, [], onPick)
  ctrl.renderBar(item_li)

  return [
    ctrl.renderBar,
    ctrl.setActive,
    $un([ctrl.unmount], () => $rm(dom, root))
  ]
}
