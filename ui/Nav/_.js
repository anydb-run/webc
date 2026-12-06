import './_.styl'
import { $add, $div, $rm, $toggle } from '@webc.site/web'
import scrollHide from '../scrollHide/_.js'

const C_ROOT = 'Nav',
  C_HIDE = 'Hide',
  C_FLOAT = 'Float',
  C_LEFT = 'NavL',
  C_RIGHT = 'NavR'

// Bind scroll auto-hide and float state onto an existing SSR/SSG Nav container
export const navBind = (root, scroll_view) =>
  scrollHide(scroll_view, (hide, floated) => {
    $toggle(root, C_HIDE, hide)
    $toggle(root, C_FLOAT, floated)
  })

// Mount transparent sticky floating navbar with scroll auto-hide and return [left, right, unmount]
export default (dom, scroll_view) => {
  const root = $div(C_ROOT),
    left = $div(C_LEFT),
    right = $div(C_RIGHT)

  $add(root, left, right)
  $add(dom, root)

  const un_scroll = navBind(root, scroll_view)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_scroll()
    $rm(dom, root)
  }

  return [left, right, unmount]
}
