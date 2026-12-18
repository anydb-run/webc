import './_.styl'
import '../Lg/_.js'
import '../Load/_.js'
import {
  $add,
  $attr,
  $b,
  $btn,
  $busy,
  $cls,
  $div,
  $img,
  $label,
  $on,
  $txt,
  $unRoot
} from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'
import captchaBox from './Box.js'
import { badgeBind, promptBind } from './js/promptRender.js'
import {
  C_BAR,
  C_HEAD,
  C_IMG,
  C_MASK,
  C_MASK_ICO,
  C_REF,
  C_ROOT,
  C_STAGE,
  C_TITLE,
  C_VISUAL,
  RETRY_SEC,
  ST_FAIL,
  ST_LOAD,
  ST_NET,
  ST_OK,
  ST_READY,
  ST_VERIFY,
  coordByTap,
  urlRevoke
} from './js/uiConst.js'

export const PASS = 0,
  RETRY = 1,
  KIND_ICON = 1,
  init = (load, submit) => {
    if (!load || !submit)
      throw new TypeError('Captcha requires init(load, submit)')
    const mount = render.bind(null, load, submit)
    return [mount, captchaBox(mount)]
  }

const stateClass = (state) => {
    if (state === ST_LOAD || state === ST_VERIFY) return 'wait'
    if (state === ST_READY) return 'ready'
    return state === ST_OK ? 'suc' : 'fail'
  },
  render = (loadChallenge, submit, dom, onDone, challenge) => {
    const root = $div(),
      head = $div(C_HEAD),
      bar = $div(C_BAR),
      visual = $div(C_VISUAL),
      ref_btn = $btn(C_REF),
      title_el = $div(C_TITLE),
      stage = $div(C_STAGE),
      img_el = $img(C_IMG),
      mask_el = $div(C_MASK),
      mask_ico = $b(),
      click_round_li = [],
      [visualRender, visualClear] = promptBind(visual),
      [badgeAdd, badgeClear] = badgeBind(stage, click_round_li)

    $attr(img_el, 'draggable', 'false')
    $attr(visual, 'aria-hidden', 'true')
    $add(bar, title_el, ref_btn)
    $add(head, bar, visual)
    $add(mask_el, mask_ico)
    $add(stage, img_el, mask_el)
    $add(root, head, stage)
    $add(dom, root)

    let req_ac,
      state = ST_LOAD,
      retry_sec = 0,
      timer_id = null,
      img_url = '',
      seed = null,
      width = 320,
      height = 320,
      round_li = [],
      round_idx = 0,
      click_all_li = [],
      promptRender = () => {}

    const reqAbort = () => req_ac?.abort(),
      timerClear = () => clearTimeout(timer_id),
      stateSet = (next) => {
        const cls = stateClass(next),
          waiting = cls === 'wait'
        state = next
        $cls(root, C_ROOT + ' ' + cls)
        $cls(mask_ico, waiting ? 'Load Big' : C_MASK_ICO)
        $busy(stage, waiting)
        ref_btn.disabled = waiting || (next === ST_OK && !!onDone)
        promptRender()
      },
      stateReset = (next_state) => {
        timerClear()
        badgeClear()
        stateSet(next_state)
      },
      stateDelay = (next_state, delay_ms, onTimeout) => {
        stateReset(next_state)
        timer_id = setTimeout(onTimeout, delay_ms)
      },
      reqBegin = (next_state) => {
        reqAbort()
        req_ac = new AbortController()
        stateReset(next_state)
        return req_ac.signal
      },
      roundShow = (idx) => {
        round_idx = idx
        badgeClear()
        const [kind, hint_li, image] = round_li[idx],
          prev_url = img_url
        if (kind !== KIND_ICON || !hint_li.length)
          throw new Error('invalid captcha round')
        img_url = URL.createObjectURL(image)
        $attr(img_el, 'src', img_url)
        urlRevoke(prev_url)
        stateSet(ST_READY)
      },
      retryTick = () => {
        --retry_sec
        if (retry_sec <= 0) {
          load()
          return
        }
        promptRender()
        timer_id = setTimeout(retryTick, 1000)
      },
      netFailTrigger = () => {
        retry_sec = RETRY_SEC
        stateDelay(ST_NET, 1000, retryTick)
      },
      challengeApply = ([next_seed, next_li, w, h]) => {
        retry_sec = 0
        click_all_li = []
        seed = next_seed
        round_li = next_li
        width = w
        height = h
        $attr(stage, 'style', 'aspect-ratio:' + w + '/' + h)
        roundShow(0)
      },
      load = async () => {
        round_li = []
        const signal = reqBegin(ST_LOAD)
        try {
          const next = await loadChallenge(signal)
          if (!signal.aborted) challengeApply(next)
        } catch {
          if (!signal.aborted) netFailTrigger()
        }
      },
      start = (next) => {
        if (next) challengeApply(next)
        else void load()
      },
      verify = async () => {
        const signal = reqBegin(ST_VERIFY)
        try {
          const [status, next] = await submit(seed, click_all_li, signal)
          if (signal.aborted) return
          if (status === PASS) {
            if (onDone) stateDelay(ST_OK, 550, onDone)
            else stateReset(ST_OK)
          } else stateDelay(ST_FAIL, 950, () => start(next))
        } catch {
          if (!signal.aborted) netFailTrigger()
        }
      },
      un_ref = $on(ref_btn, 'tap', () => {
        if (!ref_btn.disabled) load()
      }),
      un_tap = $on(stage, 'tap', (evt) => {
        if (state !== ST_READY) return
        const [, hint_li] = round_li[round_idx],
          point = coordByTap(stage, evt, width, height)
        click_round_li.push(point)
        if (click_round_li.length < hint_li.length)
          return badgeAdd(point, width, height)
        click_all_li.push(...click_round_li)
        if (round_idx + 1 < round_li.length) roundShow(round_idx + 1)
        else void verify()
      }),
      un_i18n = $i18n(
        (
          loading,
          verifying,
          ok,
          fail,
          load_fail,
          retry_in,
          refresh,
          tip_icon,
          img_alt
        ) => {
          const titleText = () => {
            if (state === ST_LOAD) return loading + '...'
            if (state === ST_VERIFY) return verifying + '...'
            if (state === ST_OK) return ok
            if (state === ST_FAIL) return fail
            if (state === ST_NET) return load_fail
            return tip_icon
          }
          $label(ref_btn, refresh)
          $attr(img_el, 'alt', img_alt)
          promptRender = () => {
            const round = round_li[round_idx]
            $txt(title_el, titleText())
            visualRender(
              state,
              round,
              state === ST_NET ? retry_in(retry_sec) : ''
            )
          }
          promptRender()
        }
      )

    start(challenge)

    return $unRoot(root, [
      reqAbort,
      timerClear,
      () => urlRevoke(img_url),
      visualClear,
      badgeClear,
      un_i18n,
      un_ref,
      un_tap
    ])
  }

export default (dom, load, submit, onDone, challenge) => {
  const [mount] = init(load, submit)
  return mount(dom, onDone, challenge)
}
