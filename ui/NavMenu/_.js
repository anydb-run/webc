import './_.styl'
import { loadOnce, onIntent } from '../preload/_.js'
import '../Btn/_.js'
import '../Load/_.js'
import { loadTarget } from '../dom/request.js'
import resizeBind from '../dom/resize.js'
import { $i18n } from '../$i18n/_.js'
import {
  $add,
  $iconBtn,
  $toggle,
  $div,
  $label,
  $on,
  $one,
  $root,
  $un,
  $unRoot
} from '../dom/_.js'
import {
  anchorActive,
  anchorList,
  anchorMake,
  anchorPick
} from '../dom/anchor.js'

const loadModule = /*#__PURE__*/ loadOnce(() => import('./drawer.js')),
  C_LIST = 'NavList',
  C_BTN = 'NavMenuBtn',
  linkMake = ([label, href]) => anchorMake('NavLink BtnP', href, false, label),
  menuBind = (btn, list, host, onPick) => {
    let drawerOpen,
      drawerUn,
      direction,
      pending,
      active = -1
    const select = (key) => {
        anchorActive(list.children, key, active)
        active = key
      },
      pick = anchorPick(select, onPick),
      [render, un_links] = anchorList(list, linkMake, pick),
      // Keep measuring the full row when the drawer replaces long labels.
      root = list.parentNode,
      fit = () => $toggle(list, 'Tight', list.offsetWidth > root.clientWidth),
      reset = () => {
        pending?.()
        pending = null
        $toggle(list, 'Expanded', false)
        drawerUn?.()
        drawerOpen = drawerUn = null
      },
      open = async () => {
        if (pending) return
        if (drawerOpen && direction === document.dir) return drawerOpen()
        reset()
        const stop = loadTarget(btn)
        pending = stop
        let bind
        try {
          bind = (await loadModule()).default
        } catch {
          // The original links remain usable when the drawer fails to load.
        }
        if (pending !== stop) return
        pending = null
        stop()
        if (!bind) return $toggle(list, 'Expanded', true)
        direction = document.dir
        ;[drawerOpen, drawerUn] = bind(host, list, pick, direction)
        drawerOpen()
      },
      setActive = (key) => {
        select(key)
        reset()
      },
      init = (items, key = active) => {
        render(items)
        setActive(key)
      },
      unmount = $un([
        reset,
        () => $toggle(list, 'Tight', false),
        resizeBind(fit, list, root),
        un_links,
        onIntent(btn, loadModule),
        $on(btn, 'tap', open),
        $i18n((menu) => $label(btn, menu))
      ])

    return [init, setActive, unmount]
  }

export const navMenuHydrate = (root, pop_dom = $root(), onPick = null) => {
  const btn = $one(root, C_BTN),
    list = $one(root, C_LIST)
  const [, , unmount] = menuBind(btn, list, pop_dom, onPick)
  return unmount
}

export default (dom, pop_dom = null, onPick = null) => {
  const root = $div('NavMenu'),
    btn = $iconBtn('BtnC ' + C_BTN),
    list = $div(C_LIST)

  $add(root, btn, list)
  $add(dom, root)
  const [init, setActive, un_menu] = menuBind(
    btn,
    list,
    pop_dom ?? root,
    onPick
  )
  return [init, setActive, $unRoot(root, [un_menu])]
}
