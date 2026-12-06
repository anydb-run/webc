import './_.styl'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $btn,
  $div,
  $on,
  $rm,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'
import Side from '../Side/_.js'

const C_ROOT = 'NavMenu',
  C_BTN = 'BtnC NavMenuBtn',
  C_ICO = 'Ico',
  C_LIST = 'NavList',
  C_DRAWER = 'NavDrawer',
  C_LINK = 'NavLink',
  C_ACTIVE = 'A',
  readDomItems = (list_el) => {
    const out_li = []
    for (const child of list_el?.children || []) {
      const href =
          child.getAttribute?.('href') ?? child.attrs?.get?.('href') ?? '',
        label = child.textContent ?? '',
        cls = String(child.className || ''),
        active = cls.split(/\s+/).includes(C_ACTIVE)
      out_li.push([label, href, active, child])
    }
    return out_li
  },
  bindMenu = (root, btn, list_el, pop_dom, init_li, onPick) => {
    const host = pop_dom || root
    let item_li = init_li,
      link_un_li = [],
      drawer_un_li = [],
      side_inst = null,
      mounted = true

    const clearLinks = () => {
        link_un_li.forEach((un) => un())
        link_un_li = []
      },
      clearDrawerLinks = () => {
        drawer_un_li.forEach((un) => un())
        drawer_un_li = []
      },
      pick = (idx) => {
        const picked = item_li[idx]
        if (!picked) return
        if (onPick) onPick(picked[1], idx, picked[0])
      },
      renderDrawer = (body, close) => {
        clearDrawerLinks()
        const box = $div(C_DRAWER)
        $add(body, box)
        item_li.forEach(([label, href, active], idx) => {
          const a = $a(active ? C_LINK + ' ' + C_ACTIVE : C_LINK)
          if (href) $attr(a, 'href', href)
          $txt(a, label)
          $add(box, a)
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
          clearDrawerLinks()
          $rm(body, box)
        }
      },
      syncDrawer = () => {
        if (!side_inst) return
        side_inst.unmount()
        side_inst = Side(host, 'left', renderDrawer)
      },
      wireExistingLinks = () => {
        clearLinks()
        item_li.forEach((it, idx) => {
          const el = it[3]
          if (!el || !onPick) return
          link_un_li.push(
            $on(el, 'tap', (e) => {
              e?.preventDefault?.()
              pick(idx)
            })
          )
        })
      },
      renderBar = (next_li) => {
        clearLinks()
        item_li.forEach(([, , , el]) => {
          if (el) $rm(list_el, el)
        })
        item_li = next_li.map(([label, href, active]) => {
          const a = $a(active ? C_LINK + ' ' + C_ACTIVE : C_LINK)
          if (href) $attr(a, 'href', href)
          $txt(a, label)
          $add(list_el, a)
          return [label, href, Boolean(active), a]
        })
        item_li.forEach((_, idx) => {
          const el = item_li[idx][3]
          link_un_li.push(
            $on(el, 'tap', (e) => {
              if (onPick) {
                e?.preventDefault?.()
                pick(idx)
              }
            })
          )
        })
        if (side_inst) syncDrawer()
      },
      setActive = (active_idx_or_href) => {
        item_li = item_li.map(([label, href, , el], idx) => {
          const active =
            typeof active_idx_or_href === 'number'
              ? idx === active_idx_or_href
              : href === active_idx_or_href
          if (el) $toggle(el, C_ACTIVE, active)
          return [label, href, active, el]
        })
        if (side_inst) syncDrawer()
      },
      openMenu = () => {
        if (!side_inst) side_inst = Side(host, 'left', renderDrawer)
        side_inst.open()
      },
      un_btn = $on(btn, 'tap', openMenu),
      un_i18n = $i18n((menu) => {
        $attr(btn, 'aria-label', menu)
        $attr(btn, 'title', menu)
      })

    wireExistingLinks()

    return {
      renderBar,
      setActive,
      openMenu,
      unmount: () => {
        if (!mounted) return
        mounted = false
        clearLinks()
        clearDrawerLinks()
        un_btn()
        un_i18n()
        side_inst?.unmount()
      }
    }
  }

// Hydrate pre-rendered Pug NavMenu element cleanly without rebuilding DOM links
export const navMenuHydrate = (
  root,
  pop_dom = globalThis.document?.body,
  onPick = null
) => {
  if (!root) return () => {}
  let btn = null,
    list_el = null
  for (const child of root.children || []) {
    const cls = String(child.className || '')
    if (cls.includes('NavMenuBtn')) btn = child
    else if (cls.includes(C_LIST)) list_el = child
  }
  if (!btn || !list_el) return () => {}
  const init_li = readDomItems(list_el),
    ctrl = bindMenu(root, btn, list_el, pop_dom, init_li, onPick)
  return ctrl.unmount
}

// Mount responsive pill navbar links (>700px) and mobile hamburger drawer (<=700px)
export default (dom, item_li = [], pop_dom = null, onPick = null) => {
  const root = $div(C_ROOT),
    btn = $btn(C_BTN),
    ico = $span(C_ICO),
    list_el = $div(C_LIST)

  $add(btn, ico)
  $add(root, btn, list_el)
  $add(dom, root)

  const ctrl = bindMenu(root, btn, list_el, pop_dom, [], onPick)
  ctrl.renderBar(item_li)

  const unmount = () => {
    ctrl.unmount()
    $rm(dom, root)
  }

  return [ctrl.renderBar, ctrl.setActive, unmount]
}
