import { $on, $un } from '../dom/_.js'
import { onIntent } from '../preload/_.js'

// The button and keyboard shortcut share one active dialog.
export default (btn, load, show, shortcut) => {
  let close
  const reset = () => {
      close = undefined
    },
    open = () => {
      close ??= show(reset)
    },
    un_li = [onIntent(btn, load), $on(btn, 'tap', open), () => close?.()]
  if (shortcut) un_li.push(shortcut(open))
  return $un(un_li)
}
