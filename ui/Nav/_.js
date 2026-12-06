import './_.styl'
import { $add, $cls, $div, $on, $rm } from '@webc.site/web'

const C_ROOT = 'Nav',
  C_HIDE = 'Hide',
  C_LEFT = 'NavL',
  C_RIGHT = 'NavR',
  HIDE_OFFSET = 48

// Mount transparent sticky floating navbar with scroll auto-hide and return [left, right, unmount]
export default (dom, scroll_view) => {
  const root = $div(C_ROOT),
    left = $div(C_LEFT),
    right = $div(C_RIGHT)

  $add(root, left, right)
  $add(dom, root)

  let last_top = 0,
    hidden = false,
    un_scroll = null

  if (scroll_view) {
    un_scroll = $on(scroll_view, 'scroll', () => {
      const top = scroll_view.scrollTop || 0,
        next_hide = top > HIDE_OFFSET && top > last_top
      if (next_hide !== hidden) {
        hidden = next_hide
        $cls(root, hidden ? C_ROOT + ' ' + C_HIDE : C_ROOT)
      }
      last_top = top
    })
  }

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_scroll?.()
    $rm(dom, root)
  }

  return [left, right, unmount]
}
