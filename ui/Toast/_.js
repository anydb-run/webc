import './_.styl'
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
  $txt
} from '../dom/_.js'
import { $i18n } from '@webc.site/i18n'

const C_STACK = 'ToastStack',
  C_TOAST = 'Toast',
  C_ERR = 'Err',
  C_OUT = 'Out',
  C_BODY = 'Body',
  C_X = 'X',
  OUT_MS = 240,
  STACK_MAP = new WeakMap(),
  stackGet = (parent) => {
    let rec = STACK_MAP.get(parent)
    if (!rec) {
      const el = $div(C_STACK)
      $add(parent, el)
      rec = { el, count: 0 }
      STACK_MAP.set(parent, rec)
    }
    ++rec.count
    return rec
  }

// Build one stacked toast; shared by string and render entries
const toastMake = (bodyRender, timeout_s, dom, cls) => {
  const parent = dom ?? $root(),
    stack = stackGet(parent),
    item = $div($join(C_TOAST, cls)),
    body = $div(C_BODY),
    x_btn = $btn(C_X)

  $add(item, body, x_btn)
  $add(stack.el, item)

  let closing = false,
    removed = false,
    timer = null,
    out_timer = null,
    child_un = null

  const un_i18n = $i18n((close) => $label(x_btn, close)),
    // Remove node and clean up empty stack after exit animation
    finish = () => {
      if (removed) return
      removed = true
      if (out_timer) clearTimeout(out_timer)
      child_un?.()
      un_i18n()
      un_tap()
      $rm(stack.el, item)
      --stack.count
      if (stack.count <= 0) {
        STACK_MAP.delete(parent)
        $rm(parent, stack.el)
      }
    },
    // Play slide-out transition before removal, or remove immediately when now is true
    toastClose = (now = false) => {
      if (removed) return
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      if (now === true) {
        finish()
        return
      }
      if (closing) return
      closing = true
      un_tap()
      $toggle(item, C_OUT, true)
      out_timer = setTimeout(finish, OUT_MS)
    },
    un_tap = $on(x_btn, 'tap', () => toastClose())

  child_un = bodyRender(body, toastClose)

  if (timeout_s > 0) {
    timer = setTimeout(() => toastClose(), timeout_s * 1000)
  }

  return toastClose
}

// Show a plain text toast and return an idempotent close closure
export const toast = (msg, timeout_s = 5, dom = null) =>
    toastMake((body) => $txt(body, msg), timeout_s, dom, ''),
  // Show a custom rendered toast and return an idempotent close closure
  toastRender = (render, timeout_s = 5, dom = null) =>
    toastMake(render, timeout_s, dom, ''),
  // Show an error-styled text toast
  toastErr = (msg, timeout_s = 5, dom = null) =>
    toastMake((body) => $txt(body, msg), timeout_s, dom, C_ERR)

export default toast
