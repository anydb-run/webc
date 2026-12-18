import './_.styl'
import boxScope from './scope.js'
import '../Btn/_.js'
import renderChild from '../dom/render.js'
import layerBind from '../dom/layer.js'
import {
  $add,
  $attr,
  $iconBtn,
  $join,
  $div,
  $label,
  $on,
  $rm,
  $root,
  $un
} from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'

const C_BOX = 'Box',
  C_MASK = 'Mask',
  C_WRAP = 'Wrap',
  C_X = 'BtnIco X'

// The same surface can be embedded without a modal layer or a focus trap.
export const boxCard = (cls) => $div($join('BoxCard', cls))

// Open modal popup with frosted card surface and close controls
const Box = (render, dom, cls = '', onClose, closable = true) => {
  const parent = dom ?? $root(),
    root = $div($join(C_BOX, cls)),
    mask = $div(C_MASK),
    wrap = $div(C_WRAP),
    card = boxCard(),
    un_li = []

  $attr(card, 'role', 'dialog')
  $attr(card, 'aria-modal', 'true')
  $add(wrap, card)
  $add(root, mask, wrap)
  $add(parent, root)

  const boxClose = $un(un_li, () => {
    $rm(root)
    onClose?.()
  })

  un_li.push(layerBind(mask, closable ? boxClose : undefined))
  if (closable) {
    const x_btn = $iconBtn(C_X)
    $add(wrap, x_btn)
    un_li.push(
      $i18n((close) => $label(x_btn, close)),
      $on(x_btn, 'tap', boxClose)
    )
  }

  renderChild(un_li, render, card, boxClose)
  return boxClose
}

// Resolve only after the view has released its resources and restored focus.
export const boxDialog = (render, cls, dom) => {
    const prev = document.activeElement,
      { promise, resolve } = Promise.withResolvers()
    let result = false
    const close = Box(
      (card, done) =>
        render(card, (value = true) => {
          result = value
          done()
        }),
      dom,
      cls,
      () => {
        prev?.focus()
        resolve(result)
      }
    )
    return [promise, close]
  },
  boxOpen = async (render, cls, signal, dom) => {
    if (signal?.aborted) return false
    const [result, close] = boxDialog(
      (card, done) => render(card, () => done()),
      cls,
      dom
    )
    if (!signal) return result
    // Rendering can synchronously abort the caller.
    if (signal.aborted) close()
    else signal.addEventListener('abort', close, { once: true })
    const accepted = await result
    signal.removeEventListener('abort', close)
    return accepted
  }

export { boxScope }
export default Box
