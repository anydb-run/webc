import './_.styl'
import '../Lg/_.js'
import { $add, $div, $rm, $toggle, $un } from '../dom/_.js'
import { hook } from '../rx/_.js'
import scrollHide from '../scrollHide/_.js'

const C_ROOT = 'Nav',
  C_HIDE = 'Hide',
  C_FLOAT = 'Float',
  C_LEFT = 'NavL',
  C_RIGHT = 'NavR'

// Shared navigation visibility hook [onNav, navEmit] for external layout sync
export const [onNav, navEmit] = hook(true),
  // Bind scroll auto-hide, float state, and optional listener onto a Nav container
  navBind = (root, scroll_view, onState) =>
    scrollHide(scroll_view, (hide, floated) => {
      $toggle(root, C_HIDE, hide)
      $toggle(root, C_FLOAT, floated)
      onState?.(hide, floated)
    })

// Mount transparent sticky floating navbar with scroll auto-hide and return [left, right, unmount]
export default (dom, scroll_view, onState) => {
  const root = $div(C_ROOT),
    left = $div(C_LEFT),
    right = $div(C_RIGHT)

  $add(root, left, right)
  $add(dom, root)

  const un_scroll = navBind(root, scroll_view, onState)

  return [left, right, $un([un_scroll], () => $rm(dom, root))]
}
