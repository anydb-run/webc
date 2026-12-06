import './_.styl'
import { $add, $div, $rm, $toggle } from '@webc.site/web'
import scrollHide from '../scrollHide/_.js'

const C_ROOT = 'Nav',
  C_HIDE = 'Hide',
  C_LEFT = 'NavL',
  C_RIGHT = 'NavR'

// Mount transparent sticky floating navbar with scroll auto-hide and return [left, right, unmount]
export default (dom, scroll_view) => {
  const root = $div(C_ROOT),
    left = $div(C_LEFT),
    right = $div(C_RIGHT)

  $add(root, left, right)
  $add(dom, root)

  const un_scroll = scrollHide(scroll_view, (hide) => {
    $toggle(root, C_HIDE, hide)
  })

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_scroll()
    $rm(dom, root)
  }

  return [left, right, unmount]
}
