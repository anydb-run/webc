import { cycleIndex, horizontalStep, verticalStep } from '../key/_.js'
import './_.styl'
import '../Btn/_.js'
import { onOption } from '../dom/choice.js'
import dropPanel from '../dropPanel/_.js'
import { panelLink, onTrigger } from '../dropPanel/trigger.js'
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

// Bind native links and action buttons to the same focus and dismissal logic.
export const dropBind = (
  dom,
  item_li,
  cls,
  panel_cls,
  onPick,
  fit,
  nextRow
) => {
  const root = $div('DropMenu'),
    trigger = $iconBtn($join(cls, 'DropTrigger')),
    menu = $div($join('DropPanel LgPanel', panel_cls)),
    panel = dropPanel(root, trigger, menu, trigger, fit),
    un_li = [panel.unmount],
    open = (idx = 0) => {
      const selected = item_li.find(
          (btn) => $get(btn, 'aria-checked') === 'true'
        ),
        target = selected || item_li.at(idx)
      panel.open()
      if (selected) $reveal(menu, selected)
      else menu.scrollTop = idx < 0 ? menu.scrollHeight : 0
      target.focus({ preventScroll: true })
    },
    label_li = item_li.map((btn) => {
      const label = $span('DropLabel LgEllipsis')
      $attr(btn, 'role', 'menuitem')
      $attr(btn, 'tabindex', -1)
      $add(btn, label)
      $add(menu, btn)
      return label
    }),
    init = (name, text_li) => {
      $attr(trigger, 'aria-label', name)
      $attr(menu, 'aria-label', name)
      label_li.forEach((el, i) => $txt(el, text_li[i]))
      panel.position()
    }

  trigger.disabled = !item_li.length
  panelLink(trigger, menu, 'menu')
  $add(root, trigger, menu)
  $add(dom, root)
  un_li.push(
    onOption(menu, (idx) => {
      panel.dismiss()
      onPick?.(idx)
    }),
    onTrigger(trigger, panel, open),
    $on(root, 'keydown', (e) => {
      const vertical = verticalStep(e),
        delta =
          vertical || (nextRow && panel.isOpen() && horizontalStep(e, menu))
      if (!delta || !item_li.length) return
      if (!panel.isOpen()) return open(delta > 0 ? 0 : -1)
      const i = item_li.indexOf(e.target),
        next =
          nextRow && vertical && i >= 0
            ? nextRow(item_li, i, delta)
            : cycleIndex(i, delta, item_li.length)
      item_li.at(next).focus()
    })
  )
  return [init, $unRoot(root, un_li)]
}

// Each action is [onPick, optional icon class].
export const dropMount = (dom, item_li, cls, panel_cls = '', fit, nextRow) => {
  const btn_li = item_li.map(([, icon]) =>
      icon ? $iconBtn($join('DropItem', icon)) : $btn('DropItem')
    ),
    pick = (idx) => {
      const [onPick] = item_li[idx]
      onPick()
    },
    [init, drop] = dropBind(dom, btn_li, cls, panel_cls, pick, fit, nextRow)
  return [init, btn_li, drop]
}

export default (dom, item_li, cls = 'BtnIco') => {
  const [init, , drop] = dropMount(dom, item_li, cls)
  return [init, drop]
}
