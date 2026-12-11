import './_.styl'
import {
  $add,
  $btn,
  $div,
  $esc,
  $label,
  $on,
  $rm,
  $root,
  $span,
  $un
} from '../dom/_.js'
import { $i18n } from '@webc.site/i18n'

const C_BOX = 'Box',
  C_MASK = 'Mask',
  C_WRAP = 'Wrap',
  C_CARD = 'BoxCard',
  C_X = 'X',
  C_ICO = 'Ico'

// Open modal popup with frosted card surface and close controls
export default (
  render,
  dom,
  { cls = '', onClose = null, closable = true } = {}
) => {
  const parent = dom ?? $root(),
    root = $div(cls ? C_BOX + ' ' + cls : C_BOX),
    mask = $div(C_MASK),
    wrap = $div(C_WRAP),
    card = $div(C_CARD),
    un_li = []

  $add(wrap, card)
  $add(root, mask, wrap)
  $add(parent, root)

  const boxClose = $un(un_li, () => {
    $rm(parent, root)
    onClose?.()
  })

  if (closable) {
    const x_btn = $btn(C_X),
      ico = $span(C_ICO)
    $add(x_btn, ico)
    $add(wrap, x_btn)
    un_li.push(
      $i18n((close) => $label(x_btn, close)),
      $on(x_btn, 'tap', boxClose),
      $on(mask, 'tap', boxClose),
      $esc(boxClose)
    )
  }

  const child_un = render?.(card, boxClose)
  if (typeof child_un === 'function') un_li.push(child_un)
  return boxClose
}
