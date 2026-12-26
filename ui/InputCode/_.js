import './_.styl'
import '../Btn/_.js'
import '../Load/_.js'
import { $i18n } from '../$i18n/_.js'
import {
  $add,
  $attr,
  $btn,
  $busy,
  $div,
  $on,
  $rm,
  $span,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import Input, { inputValidity } from '../Input/_.js'
import Countdown from '../Countdown/_.js'
import Pop from '../Pop/_.js'

// One sender owns the cooldowns for one purpose, even across form changes.
export const init = (sendCode) => mount.bind(null, sendCode, new Map())

const mount = (
  sendCode,
  deadline,
  dom,
  target,
  account = () => target.value.trim()
) => {
  const row = $div('InputCode InputRow InputGroup'),
    [input, initText, drop] = Input(row),
    send = $btn('Btn InputCodeSend'),
    label = $span('InputCodeLabel'),
    hint = $span('InputCodeCountdown'),
    [, un_pop] = Pop(
      row,
      (trigger) => $add(trigger, send),
      (body) => $add(body, hint)
    ),
    trigger = send.parentNode,
    [start, un_timer] = Countdown(send, (seconds) => {
      rest = seconds
      if (!rest) deadline.delete(current)
      send.disabled = pending || rest > 0
      render?.()
    }),
    ac = new AbortController()
  let render,
    rest = 0,
    pending = false,
    failed = false,
    current = account()
  const sync = () => {
      $toggle(label, 'Load', pending)
      $busy(send, pending)
      const saved = deadline.get(current)
      if (saved) start(saved[0], saved[1])
      else start(0)
    },
    reset = () => {
      input.value = ''
      inputValidity(input, '', false)
    },
    change = () => {
      const next = account()
      if (next === current) return
      current = next
      failed = false
      reset()
      sync()
    },
    request = async () => {
      const id = account(),
        saved = deadline.get(id)
      if (pending || (saved && saved[1] > Date.now())) return
      if (!target.reportValidity() || !id) return target.focus()
      current = id
      pending = true
      failed = false
      sync()
      try {
        const seconds = await sendCode(id, ac.signal)
        if (ac.signal.aborted || !(seconds > 0)) return
        deadline.set(id, [seconds, Date.now() + seconds * 1000])
        if (id === account()) {
          reset()
          input.focus()
        }
      } catch {
        failed = id === account()
      } finally {
        pending = false
        if (!ac.signal.aborted) sync()
      }
    }
  $attr(input, 'autocomplete', 'one-time-code')
  $attr(input, 'inputmode', 'numeric')
  $attr(label, 'aria-live', 'polite')
  $attr(hint, 'aria-hidden', 'true')
  $add(send, label)
  $add(dom, row)
  sync()
  const un = $un(
    [
      drop,
      un_pop,
      un_timer,
      $on(target, 'input', change),
      $on(send, 'tap', request),
      $i18n((waiting, send_code, code_sent, countdown, retry_send) => {
        render = () => {
          const sent = !pending && rest > 0,
            title = pending
              ? ''
              : sent
                ? code_sent
                : failed
                  ? retry_send
                  : send_code
          $attr(send, 'aria-label', pending ? waiting : null)
          if (label.textContent !== title) $txt(label, title)
          const detail = sent ? countdown(rest) : ''
          $txt(hint, detail)
          $attr(trigger, 'tabindex', sent ? 0 : null)
          $attr(trigger, 'role', sent ? 'group' : null)
          $attr(trigger, 'aria-label', sent ? title + ' ' + detail : null)
          if (!sent && document.activeElement === trigger) send.focus()
        }
        render()
      })
    ],
    () => {
      ac.abort()
      input.value = ''
      $rm(row)
    }
  )
  return [input, initText, un]
}

// Mount both fields when the form does not already own an account input.
export default (dom, sendCode, type = 'email') => {
  const [target, initTarget, un_target] = Input(dom, '', type),
    [code, initCode, un_code] = init(sendCode)(dom, target),
    initText = (account_label, code_label, hint) => {
      initTarget(account_label)
      initCode(code_label, hint)
    }
  target.required = true
  return [[target, code], initText, $un([un_code, un_target])]
}
