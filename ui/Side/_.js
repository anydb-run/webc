import './_.styl'
import { $add, $div, $esc, $on, $rm, $toggle } from '@webc.site/web'
import Scroll from '../Scroll/_.js'

const C_ROOT = 'Side',
  C_MASK = 'SideMask',
  C_IN = 'SideIn',
  C_OPEN = 'Open',
  SIDE_CLS = {
    left: '',
    right: 'Right',
    top: 'Top',
    bottom: 'Bottom'
  }

// Mount slide-out glass drawer with backdrop mask, virtual scroll, Esc and mask close
export default (dom, side = 'left', render, onClose) => {
  const dir_cls = SIDE_CLS[side] || '',
    root = $div(dir_cls ? C_ROOT + ' ' + dir_cls : C_ROOT),
    mask = $div(C_MASK),
    panel = $div(C_IN),
    [body, un_scroll, sync] = Scroll(panel, 'v', 'SideScroll')

  $add(root, mask, panel)
  $add(dom, root)

  let is_open = false,
    mounted = true,
    child_un = null,
    sx = 0,
    sy = 0

  if (typeof render === 'function') {
    child_un = render(body, () => close()) ?? null
    sync()
  }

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
    un_mask = $on(mask, 'tap', close),
    un_esc = $esc(() => {
      if (is_open) close()
    }),
    un_tstart = $on(panel, 'touchstart', (e) => {
      const t = e?.touches?.[0]
      if (!t) return
      sx = t.clientX
      sy = t.clientY
    }),
    un_tend = $on(panel, 'touchend', (e) => {
      const t = e?.changedTouches?.[0]
      if (!t || !is_open) return
      const dx = t.clientX - sx,
        dy = t.clientY - sy
      if (
        (side === 'left' && dx < -56) ||
        (side === 'right' && dx > 56) ||
        (side === 'top' && dy < -56) ||
        (side === 'bottom' && dy > 56)
      ) {
        close()
      }
    }),
    unmount = () => {
      if (!mounted) return
      mounted = false
      un_mask()
      un_esc()
      un_tstart()
      un_tend()
      if (typeof child_un === 'function') child_un()
      un_scroll()
      $rm(dom, root)
    }

  return { open, close, toggle, isOpen, body, sync, unmount }
}
