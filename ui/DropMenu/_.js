import { cycleIndex, horizontalStep, verticalStep } from '../key/_.js'
import './_.styl'
import '../Btn/_.js'
import { onOption } from '../dom/choice.js'
import dropPanel from '../dropPanel/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $get,
  $iconBtn,
  $join,
  $on,
  $reveal,
  $span,
  $txt,
  $unRoot
} from '../dom/_.js'

// Each item is [onPick, optional icon class]. Labels can change while open.
export const dropMount = (dom, item_li, cls, panel_cls = '', fit, nextRow) => {
  const root = $div('DropMenu'),
    trigger = $iconBtn($join(cls, 'DropTrigger')),
    menu = $div($join('DropPanel LgPanel', panel_cls)),
    panel = dropPanel(root, trigger, menu, trigger, fit),
    un_li = [panel.unmount],
    labels = [],
    open = (idx) => {
      const selected = buttons.find(
          (btn) => $get(btn, 'aria-checked') === 'true'
        ),
        target = selected || buttons.at(idx)
      panel.open()
      if (selected) $reveal(menu, selected)
      else menu.scrollTop = idx < 0 ? menu.scrollHeight : 0
      target.focus({ preventScroll: true })
    },
    buttons = item_li.map(([, icon]) => {
      const btn = icon ? $iconBtn($join('DropItem', icon)) : $btn('DropItem'),
        label = $span('DropLabel LgEllipsis')
      labels.push(label)
      $attr(btn, 'role', 'menuitem')
      $attr(btn, 'tabindex', -1)
      $add(btn, label)
      $add(menu, btn)
      return btn
    }),
    init = (name, label_li) => {
      $attr(trigger, 'aria-label', name)
      $attr(menu, 'aria-label', name)
      labels.forEach((el, i) => $txt(el, label_li[i]))
      panel.position()
    }

  trigger.disabled = !buttons.length
  $attr(trigger, 'aria-haspopup', 'menu')
  $attr(menu, 'role', 'menu')
  $add(root, trigger, menu)
  $add(dom, root)
  un_li.push(
    onOption(menu, (idx) => {
      const [pick] = item_li[idx]
      panel.dismiss()
      pick()
    }),
    $on(trigger, 'tap', () => (panel.isOpen() ? panel.close() : open(0))),
    $on(root, 'keydown', (e) => {
      const vertical = verticalStep(e),
        delta =
          vertical || (nextRow && panel.isOpen() && horizontalStep(e, menu))
      if (!delta || !buttons.length) return
      if (!panel.isOpen()) return open(delta > 0 ? 0 : -1)
      const i = buttons.indexOf(e.target),
        next =
          nextRow && vertical && i >= 0
            ? nextRow(buttons, i, delta)
            : cycleIndex(i, delta, buttons.length)
      buttons.at(next).focus()
    })
  )
  return [init, buttons, $unRoot(root, un_li)]
}

export default (dom, item_li, cls = 'BtnIco') => {
  const [init, , drop] = dropMount(dom, item_li, cls)
  return [init, drop]
}
