import { $attr, $on, $onEsc, $rtl, $un, $unClear } from '../dom/_.js'
import onOutTap from '../outTap/_.js'

// Use the top layer so a scroll viewport cannot clip the menu.
const EDGE = 8,
  GAP = 6,
  place = (target, menu, anchor, fit) => {
    const { top, bottom, left, right } = target.getBoundingClientRect(),
      { innerWidth, innerHeight } = document.defaultView,
      above = top - GAP - EDGE,
      below = innerHeight - bottom - GAP - EDGE,
      available = Math.max(0, above, below)
    // Constrain the scroll viewport before measuring the final panel.
    menu.style.setProperty('--panel-space', available + 'px')
    if (fit) {
      const { width } = anchor.getBoundingClientRect()
      fit(menu, Math.min(width, innerWidth - 2 * EDGE), available)
    }
    const { width, height } = menu.getBoundingClientRect(),
      x = $rtl(menu) ? left : right - width,
      // Icon grids prefer the space above the dialog's close button.
      up = (fit && height <= above) || (height > below && above > below),
      y = up ? top - GAP - height : bottom + GAP
    menu.style.top =
      Math.max(EDGE, Math.min(y, innerHeight - height - EDGE)) + 'px'
    menu.style.left =
      Math.max(EDGE, Math.min(x, innerWidth - width - EDGE)) + 'px'
  }

export default (root, trigger, menu, target = trigger, fit) => {
  const open_li = [],
    isOpen = () => open_li.length > 0,
    position = () => {
      if (isOpen()) place(target, menu, root.parentNode, fit)
    },
    close = () => {
      if (!isOpen()) return
      $unClear(open_li)
      menu.hidePopover()
      $attr(trigger, 'aria-expanded', 'false')
      $attr(trigger, 'aria-activedescendant', null)
    },
    dismiss = () => {
      close()
      trigger.focus({ preventScroll: true })
    },
    open = () => {
      if (isOpen()) return position()
      menu.showPopover()
      $attr(trigger, 'aria-expanded', 'true')
      open_li.push(
        onOutTap(root, close),
        $on(
          document,
          'scroll',
          (e) => {
            if (!root.contains(e.target)) close()
          },
          true
        ),
        $on(document.defaultView, 'resize', close)
      )
      position()
    },
    unmount = $un([
      $onEsc(root, dismiss, isOpen),
      $on(root, 'focusout', (e) => {
        if (e.relatedTarget && !root.contains(e.relatedTarget)) close()
      }),
      close
    ])
  $attr(trigger, 'aria-expanded', 'false')
  $attr(menu, 'popover', 'manual')
  return { open, close, dismiss, isOpen, position, unmount }
}
