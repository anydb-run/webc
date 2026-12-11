import './_.styl'
import { $add, $div, $esc, $on, $rm, $toggle, $un } from '../dom/_.js'
import Scroll from '../Scroll/_.js'

const C_ROOT = 'Side',
  C_MASK = 'SideMask',
  C_IN = 'SideIn',
  C_OPEN = 'Open',
  SWIPE_MIN = 56,
  SIDE_CLS = {
    left: '',
    right: 'Right',
    top: 'Top',
    bottom: 'Bottom'
  },
  SWIPE_CLOSE = {
    left: (dx) => dx < -SWIPE_MIN,
    right: (dx) => dx > SWIPE_MIN,
    top: (_, dy) => dy < -SWIPE_MIN,
    bottom: (_, dy) => dy > SWIPE_MIN
  }

// Mount slide-out glass drawer with backdrop mask, virtual scroll, Esc and mask close
export default (dom, render, { side = 'left', onClose = null } = {}) => {
  const dir_cls = SIDE_CLS[side] || '',
    root = $div(dir_cls ? C_ROOT + ' ' + dir_cls : C_ROOT),
    mask = $div(C_MASK),
    panel = $div(C_IN),
    [body, sync, un_scroll] = Scroll(panel, { axis: 'v', cls: 'SideScroll' }),
    swipeClose = SWIPE_CLOSE[side] || SWIPE_CLOSE.left

  $add(root, mask, panel)
  $add(dom, root)

  let is_open = false,
    sx = 0,
    sy = 0

  const setOpen = (next) => {
      if (is_open === next) return
      is_open = next
      $toggle(root, C_OPEN, is_open)
      if (!is_open) onClose?.()
      else sync()
    },
    open = () => setOpen(true),
    close = () => setOpen(false),
    toggle = () => setOpen(!is_open),
    isOpen = () => is_open,
    child_un = typeof render === 'function' ? render(body, close) : null

  if (child_un !== null) sync()

  const un_li = [
    un_scroll,
    $on(mask, 'tap', close),
    $esc(() => {
      if (is_open) close()
    }),
    $on(panel, 'touchstart', (e) => {
      const t = e?.touches?.[0]
      if (!t) return
      sx = t.clientX
      sy = t.clientY
    }),
    $on(panel, 'touchend', (e) => {
      const t = e?.changedTouches?.[0]
      if (!t || !is_open) return
      if (swipeClose(t.clientX - sx, t.clientY - sy)) close()
    })
  ]
  if (typeof child_un === 'function') un_li.push(child_un)

  return {
    open,
    close,
    toggle,
    isOpen,
    body,
    sync,
    unmount: $un(un_li, () => $rm(dom, root))
  }
}
