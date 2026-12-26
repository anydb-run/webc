import './_.styl'
import '../Lg/_.js'
import '../Load/_.js'
import Captcha3d from '../Captcha3d/_.js'
import {
  $busy,
  $cls,
  $label,
  $loadBox,
  $on,
  $rm,
  $txt,
  $unRoot
} from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'
import captchaBox from './Box.js'
import { PASS } from './js/contract.js'
import card from './js/card.js'
import effects from './js/effect.js'
import session from './js/session.js'
import trace from './js/trace.js'
import {
  OK_DELAY_MS,
  ST_FAIL,
  ST_LOAD,
  ST_NET,
  ST_IDLE,
  ST_OK,
  ST_READY,
  ST_VERIFY
} from './js/uiConst.js'

export { PASS, RETRY } from './js/contract.js'

export const init = (load, submit) => {
  if (!load || !submit)
    throw new TypeError('Captcha requires init(load, submit)')
  const mount = render.bind(null, load, submit)
  return [mount, captchaBox(mount)]
}

const names = ['loading', 'ready', 'wait', 'suc', 'fail', 'net', 'idle'],
  render = (loadChallenge, submit, dom, onDone, challenge) => {
    const {
        root,
        title,
        sub,
        ref,
        stage,
        mask,
        resume,
        message,
        action,
        hintLoad,
        hintDrop
      } = card(dom),
      [reset, capture, un_trace, traceActive, track] = trace()
    let state = ST_LOAD,
      board,
      timer,
      loader,
      active,
      renderText = () => {}
    const [burst, clearEffects, un_effects] = effects(
        stage,
        () => state === ST_READY && active
      ),
      clear = () => {
        clearTimeout(timer)
        board?.stop()
        clearEffects()
        hintDrop()
      },
      show = (next) => {
        state = next
        reset(state === ST_READY && board.scene)
        $cls(root, 'Captcha Lg ' + names[state])
        if (loader) {
          $rm(loader)
          loader = undefined
          $busy(stage, false)
        }
        if (state === ST_LOAD || state === ST_VERIFY)
          loader = $loadBox(state === ST_LOAD ? root : mask, stage)
        ref.disabled = !!loader || (state === ST_OK && !!onDone)
        renderText()
      },
      finish = (state) => {
        clear()
        show(state)
      },
      rejected = () => finish(ST_FAIL),
      failed = () => {
        scope.cancel()
        finish(ST_NET)
      },
      scope = session(
        () => (state === ST_VERIFY ? failed() : load()),
        failed,
        (value) => {
          active = value
          traceActive(value)
          board?.setActive(value)
          if (!value) clearEffects()
        }
      ),
      verify = (id, commands, input, x, y) => {
        const path = capture(input)
        burst(x, y)
        show(ST_VERIFY)
        void scope.run(
          (signal) => submit(id, commands, path, signal),
          ([status]) => {
            if (status === PASS) {
              show(ST_OK)
              if (onDone) timer = setTimeout(onDone, OK_DELAY_MS)
            } else rejected()
          }
        )
      },
      load = (initial) => {
        clear()
        if (!active) show(ST_IDLE)
        return scope.run(
          async (signal) => {
            show(ST_LOAD)
            const [id, hint, field] = initial ?? (await loadChallenge(signal))
            signal.throwIfAborted()
            const decoded = hintLoad(hint)
            board ??= Captcha3d(stage, track)
            await decoded
            return [id, field]
          },
          ([id, field]) => {
            show(ST_READY)
            board.play(field, verify.bind(null, id), rejected)
          }
        )
      },
      un_lang = $i18n(
        (
          loading,
          verifying,
          ok,
          fail,
          load_fail,
          play_again,
          refresh,
          flight_title,
          flight_task,
          flight_start
        ) => {
          const titles = [loading, flight_title, verifying, ok],
            messages = { [ST_NET]: load_fail, [ST_FAIL]: fail }
          $label(ref, refresh)
          $txt(sub, flight_task)
          renderText = () => {
            $txt(title, titles[state] ?? '')
            $txt(message, messages[state] ?? '')
            $txt(action, state === ST_IDLE ? flight_start : play_again)
          }
          renderText()
        }
      )
    void load(challenge)
    return $unRoot(root, [
      scope.drop,
      clear,
      () => board?.drop(),
      $on(resume, 'tap', () => {
        if (state === ST_IDLE) scope.resume()
        else if (state === ST_FAIL || state === ST_NET) void load()
      }),
      un_trace,
      un_effects,
      un_lang,
      $on(ref, 'tap', () => {
        if (!ref.disabled) void load()
      })
    ])
  }

export default (dom, load, submit, onDone, challenge) => {
  const [mount] = init(load, submit)
  return mount(dom, onDone, challenge)
}
