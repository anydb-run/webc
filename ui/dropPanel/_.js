import { $attr, $on, $onEsc, $rtl, $un, $unClear } from '../dom/_.js'
import onOutTap from '../outTap/_.js'

// Use the top layer so a scroll viewport cannot clip the menu.
const place = (target, menu, anchor, fit) => {
  const { top, bottom, left, right } = target.getBoundingClientRect(),
    { innerWidth, innerHeight } = document.defaultView,
    row = fit && anchor.getBoundingClientRect()
  if (row) {
    fit(
      menu,
      Math.min(row.width, innerWidth - 16),
      Math.max(top, innerHeight - bottom) - 14
    )
  }
  const { width, height } = menu.getBoundingClientRect(),
    x = row && $rtl(menu) ? left : right - width,
    above = top - height - 6,
    below = bottom + 6,
    // Keep the area below an icon row free for the dialog's close button.
    y = (row && above >= 8) || below + height > innerHeight - 8 ? above : below
  menu.style.top = Math.max(8, y) + 'px'
  menu.style.left = Math.max(8, Math.min(x, innerWidth - width - 8)) + 'px'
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
