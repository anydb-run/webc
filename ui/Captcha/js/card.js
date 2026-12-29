import {
  $add,
  $attr,
  $b,
  $btn,
  $busy,
  $cls,
  $div,
  $label,
  $loadBox,
  $new,
  $rm,
  $span,
  $txt
} from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import {
  ST_FAIL,
  ST_IDLE,
  ST_LOAD,
  ST_NET,
  ST_OK,
  ST_VERIFY
} from './uiConst.js'
import { HINT_INK, HINT_GLOW } from '../../Captcha3d/js/hint.js'
import { sceneFrame } from '../../Captcha3d/js/geometry.js'
import { ROUND_COUNT } from '../../Captcha3d/js/rule.js'

const names = ['loading', 'ready', 'wait', 'suc', 'fail', 'net', 'idle']

export default (dom) => {
  const root = sceneFrame(),
    head = $div('CapHead'),
    ico = $b('CapTipIco'),
    hint = $new('canvas'),
    mid = $div('CapMid'),
    heading = $div('CapHeading'),
    title = $div('CapTitle'),
    round = $span('CapRound'),
    current = $span(),
    slash = $span('CapSlash'),
    total = $span(),
    sub = $div('CapSub'),
    ref = $btn('CapRef'),
    stage = $div('CapStage'),
    resume = $btn('CapResume'),
    message = $span('CapMessage'),
    action = $span('CapAction')
  mid.style.setProperty(
    '--cap-arrow',
    'rgb(' + HINT_INK + '),rgb(' + HINT_GLOW + ')'
  )
  $attr(title, 'role', 'status')
  $attr(round, 'role', 'status')
  $attr(round, 'dir', 'ltr')
  $attr(message, 'role', 'status')
  $attr(hint, 'aria-hidden', 'true')
  $add(ico, hint)
  $txt(slash, '/')
  $txt(total, ROUND_COUNT)
  $add(round, current, slash, total)
  $add(heading, title, round)
  $add(mid, heading, sub)
  $add(head, ico, mid, ref)
  $add(resume, message, action)
  $add(root, head, stage, resume)
  $add(dom, root)
  let state, loader, renderText
  const show = (next) => {
      state = next
      $cls(root, 'Captcha Lg ' + names[state])
      if (loader) {
        $rm(loader)
        loader = undefined
        $busy(stage, false)
      }
      if (state === ST_LOAD || state === ST_VERIFY)
        loader = $loadBox(state === ST_LOAD ? root : stage, stage)
      ref.disabled = !!loader
      if (state === ST_OK) {
        $cls(title, 'CapDone')
        root.replaceChildren(title)
      }
      renderText?.()
    },
    drop = $i18n(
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
          $txt(title, titles[state])
          $txt(message, messages[state])
          $txt(action, state === ST_IDLE ? flight_start : play_again)
        }
        renderText()
      }
    )
  return {
    root,
    ref,
    stage,
    resume,
    hint,
    showRound: (number) => $txt(current, number),
    get state() {
      return state
    },
    show,
    drop
  }
}
