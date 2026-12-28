import './_.styl'
import '../Lg/_.js'
import '../Load/_.js'
import Captcha3d from '../Captcha3d/_.js'
import { $on, $un, $unRoot } from '../dom/_.js'
import { boxOpen } from '../Box/_.js'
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
  return [mount, (signal) => boxOpen(mount, 'CapBox', signal)]
}

const render = (loadChallenge, submit, dom, onDone) => {
  const view = card(dom),
    { root, ref, stage, resume, hint } = view,
    [clearEffects, hover] = effects(stage),
    [reset, capture, un_trace, traceActive, track] = trace(hover)
  let board, timer
  const show = (next) => {
      if (view.state === ST_READY) reset()
      view.show(next)
    },
    rejected = () => {
      clearEffects()
      show(ST_FAIL)
    },
    dropBoard = () => {
      board?.drop()
      board = undefined
    },
    failed = () => {
      scope.cancel()
      dropBoard()
      clearEffects()
      show(ST_NET)
    },
    scope = session(failed, (active) => {
      if (active && view.state === ST_IDLE) return load()
      if (!active) {
        if (view.state === ST_VERIFY) return failed()
        if (view.state === ST_LOAD) {
          scope.cancel()
          return show(ST_IDLE)
        }
        clearEffects()
      }
      if (view.state === ST_READY) {
        traceActive(active)
        board.setActive(active)
      }
    }),
    verify = (id, commands, input, elapsed) => {
      const path = capture(input, elapsed)
      show(ST_VERIFY)
      void scope.run(
        (signal) => submit(id, commands, path, signal),
        ([status]) => {
          if (status !== PASS) return rejected()
          release()
          show(ST_OK)
          if (onDone) timer = setTimeout(onDone, OK_DELAY_MS)
        }
      )
    },
    load = () => {
      board?.stop()
      clearEffects()
      if (!scope.active) return show(ST_IDLE)
      show(ST_LOAD)
      void scope.run(
        async (signal) => {
          const challenge = await loadChallenge(signal)
          signal.throwIfAborted()
          board ??= Captcha3d(stage, track, hint, view.showRound)
          await board.prepare()
          return challenge
        },
        ([id, field]) => {
          show(ST_READY)
          const start = board.play(field, verify.bind(null, id), rejected)
          if (view.state === ST_READY) reset(board.scene, start)
        }
      )
    }
  const release = $un([
    clearEffects,
    dropBoard,
    un_trace,
    scope.drop,
    $on(resume, 'tap', () => {
      if (view.state === ST_IDLE) scope.resume()
      else if (view.state === ST_FAIL || view.state === ST_NET) load()
    }),
    $on(ref, 'tap', () => {
      if (!ref.disabled) load()
    })
  ])
  load()
  return $unRoot(root, [view.drop, release, () => clearTimeout(timer)])
}

export default (dom, load, submit, onDone) => render(load, submit, dom, onDone)
