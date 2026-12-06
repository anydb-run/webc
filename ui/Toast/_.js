import './_.styl'
import {
  $add,
  $attr,
  $div,
  $on,
  $rm,
  $root,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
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

// Show stacked toast notification and return idempotent close closure
export const toast = (msg_or_render, timeout_s = 5, dom, cls = '') => {
    const parent = dom ?? $root(),
      stack = stackGet(parent),
      item = $div(cls ? C_TOAST + ' ' + cls : C_TOAST),
      body = $div(C_BODY),
      x_btn = $span(C_X)

    $add(item, body, x_btn)
    $add(stack.el, item)

    let closing = false,
      removed = false,
      timer = null,
      out_timer = null,
      child_un = null

    const un_i18n = $i18n((close) => {
        $attr(x_btn, 'title', close)
        $attr(x_btn, 'aria-label', close)
      }),
      // Remove node and clean up empty stack after exit animation
      finish = () => {
        if (removed) return
        removed = true
        if (out_timer) clearTimeout(out_timer)
        if (typeof child_un === 'function') child_un()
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

    if (typeof msg_or_render === 'function') {
      child_un = msg_or_render(body, () => toastClose())
    } else {
      $txt(body, msg_or_render)
    }

    if (timeout_s > 0) {
      timer = setTimeout(() => toastClose(), timeout_s * 1000)
    }

    return toastClose
  },
  // Show error-styled stacked toast notification
  toastErr = (msg_or_render, timeout_s = 5, dom) =>
    toast(msg_or_render, timeout_s, dom, C_ERR)

export default toast
