import './_.styl'
import '../Lg/_.js'
import {
  $add,
  $btn,
  $join,
  $div,
  $label,
  $on,
  $rm,
  $root,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import renderChild from '../dom/render.js'
import { $i18n } from '../$i18n/_.js'

const C_STACK = 'ToastStack',
  C_TOAST = 'Toast',
  C_ERR = 'Err',
  C_OUT = 'Out',
  C_BODY = 'Body',
  C_X = 'X',
  OUT_MS = 240,
  STACK_MAP = new WeakMap(),
  stackGet = (parent) => {
    let stack = STACK_MAP.get(parent)
    if (!stack) {
      stack = $div(C_STACK)
      $add(parent, stack)
      STACK_MAP.set(parent, stack)
    }
    return stack
  }

// Build one stacked toast; shared by string and render entries
const toastMake = (bodyRender, timeout_s, dom, cls) => {
  const parent = dom ?? $root(),
    stack = stackGet(parent),
    item = $div($join(C_TOAST, cls)),
    body = $div(C_BODY),
    x_btn = $btn(C_X)

  $add(item, body, x_btn)
  $add(stack, item)

  let closing = false,
    timer
  const un_li = [
      $i18n((close) => $label(x_btn, close)),
      $on(x_btn, 'tap', () => toastClose())
    ],
    finish = $un(un_li, () => {
      clearTimeout(timer)
      $rm(item)
      if (!stack.children.length) {
        STACK_MAP.delete(parent)
        $rm(stack)
      }
    }),
    toastClose = (now = false) => {
      if (closing && !now) return
      closing = true
      if (now) return finish()
      clearTimeout(timer)
      $toggle(item, C_OUT, true)
      timer = setTimeout(finish, OUT_MS)
    }

  if (timeout_s > 0) timer = setTimeout(toastClose, timeout_s * 1000)
  renderChild(un_li, bodyRender, body, toastClose)
  return toastClose
}

const textRender = (msg) => (body) => $txt(body, msg)

// Show a plain text toast and return an idempotent close closure
export const toast = (msg, timeout_s = 5, dom = null) =>
    toastMake(textRender(msg), timeout_s, dom, ''),
  // Show a custom rendered toast and return an idempotent close closure
  toastRender = (render, timeout_s = 5, dom = null) =>
    toastMake(render, timeout_s, dom, ''),
  // Show an error-styled text toast
  toastErr = (msg, timeout_s = 5, dom = null) =>
    toastMake(textRender(msg), timeout_s, dom, C_ERR)

export default toast
