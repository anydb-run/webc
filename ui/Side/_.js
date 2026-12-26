import './_.styl'
import { $add, $div, $join, $on, $toggle, $unPush, $unRoot } from '../dom/_.js'
import layerBind from '../dom/layer.js'
import Scroll from '../Scroll/_.js'

const C_ROOT = 'Side',
  C_MASK = 'SideMask',
  C_IN = 'SideIn',
  C_OPEN = 'Open',
  SWIPE_MIN = 56,
  SIDE = {
    left: ['', (dx) => dx < -SWIPE_MIN],
    right: ['Right', (dx) => dx > SWIPE_MIN],
    top: ['Top', (_, dy) => dy < -SWIPE_MIN],
    bottom: ['Bottom', (_, dy) => dy > SWIPE_MIN]
  }

// Mount slide-out glass drawer with backdrop mask, virtual scroll, Esc and mask close
export default (dom, render, side = 'left', onClose = null) => {
  const [cls, swipeClose] = SIDE[side],
    root = $div($join(C_ROOT, cls)),
    mask = $div(C_MASK),
    panel = $div(C_IN),
    [body, sync, un_scroll] = Scroll(panel, 'v', 'SideScroll')

  $add(root, mask, panel)
  $add(dom, root)

  let active = true,
    un_layer,
    sx = 0,
    sy = 0

  const setOpen = (next) => {
      if (!active || isOpen() === next) return
      $toggle(root, C_OPEN, next)
      if (next) {
        un_layer = layerBind(mask, close)
        sync()
      } else {
        un_layer()
        un_layer = undefined
        onClose?.()
      }
    },
    open = () => setOpen(true),
    close = () => setOpen(false),
    toggle = () => setOpen(!isOpen()),
    isOpen = () => Boolean(un_layer),
    child_un = render(body, close)

  sync()

  const un_li = [
    un_scroll,
    () => {
      active = false
      un_layer?.()
      un_layer = undefined
    },
    $on(panel, 'touchstart', (e) => {
      const t = e.touches[0]
      sx = t.clientX
      sy = t.clientY
    }),
    $on(panel, 'touchend', (e) => {
      const t = e.changedTouches[0]
      if (swipeClose(t.clientX - sx, t.clientY - sy)) close()
    })
  ]
  $unPush(un_li, child_un)

  return {
    open,
    close,
    toggle,
    isOpen,
    body,
    sync,
    unmount: $unRoot(root, un_li)
  }
}
