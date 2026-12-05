import './_.styl'
import {
  $a,
  $add,
  $attr,
  $div,
  $esc,
  $on,
  $rm,
  $root,
  $span
} from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'

const C_BOX = 'Box',
  C_MASK = 'Mask',
  C_WRAP = 'Wrap',
  C_CARD = 'Card',
  C_X = 'X',
  C_ICO = 'Ico'

// Open modal popup with frosted card surface and close controls
export default (render, dom, cls = '', onClose, closable = true) => {
  const parent = dom ?? $root(),
    root = $div(cls ? C_BOX + ' ' + cls : C_BOX),
    mask = $div(C_MASK),
    wrap = $div(C_WRAP),
    card = $div(C_CARD),
    un_li = []

  $add(wrap, card)
  $add(root, mask, wrap)
  $add(parent, root)

  let closed = false,
    child_un = null

  const boxClose = () => {
    if (closed) return
    closed = true
    child_un?.()
    for (let i = 0; i < un_li.length; ++i) un_li[i]()
    $rm(parent, root)
    onClose?.()
  }

  if (closable) {
    const x_btn = $a(C_X),
      ico = $span(C_ICO)
    $add(x_btn, ico)
    $add(wrap, x_btn)
    un_li.push(
      $i18n((close) => {
        $attr(x_btn, 'title', close)
        $attr(x_btn, 'aria-label', close)
      }),
      $on(x_btn, 'tap', boxClose),
      $on(mask, 'tap', boxClose),
      $esc(boxClose)
    )
  }

  child_un = render?.(card, boxClose)
  return boxClose
}
