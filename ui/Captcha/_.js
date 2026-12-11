import './_.styl'
import '../Lg/_.js'
import {
  $add,
  $attr,
  $b,
  $btn,
  $div,
  $img,
  $label,
  $on,
  $rm,
  $style,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Box from '../Box/_.js'
import challengeDecode from './js/challengeDecode.js'
import clickEncode from './js/clickEncode.js'
import { TIP_WEBP } from './js/const.js'
import { badgeBind, promptBind } from './js/promptRender.js'
import { tipUri } from './js/tipUri.js'
import {
  C_BAR,
  C_HEAD,
  C_IMG,
  C_MASK,
  C_MASK_ICO,
  C_MODAL,
  C_REF,
  C_ROOT,
  C_STAGE,
  C_TITLE,
  C_VISUAL,
  CLS_LI,
  RETRY_SEC,
  ST_CLS_LI,
  ST_FAIL,
  ST_LOAD,
  ST_NET,
  ST_OK,
  ST_READY,
  ST_VERIFY,
  argAssert,
  coordByTap,
  titleText,
  urlRevoke
} from './js/uiConst.js'

// Render multi-round click CAPTCHA with locked header height and backend-only verification
const Captcha = (dom, create_url, verify_url, browser_id, binFetch, onPass) => {
  argAssert(create_url, verify_url, browser_id, binFetch)

  const root = $div(C_ROOT),
    head = $div(C_HEAD),
    bar = $div(C_BAR),
    visual = $div(C_VISUAL),
    ref_btn = $btn(C_REF),
    title_el = $div(C_TITLE),
    stage = $div(C_STAGE),
    img_el = $img(C_IMG),
    mask_el = $div(C_MASK),
    mask_ico = $b(C_MASK_ICO),
    [visualRender, visualClear] = promptBind(visual),
    [badgeRender, badgeClear] = badgeBind(stage)

  $attr(img_el, 'draggable', 'false')
  $attr(visual, 'aria-hidden', 'true')
  $add(bar, title_el, ref_btn)
  $add(head, bar, visual)
  $add(mask_el, mask_ico)
  $add(stage, img_el, mask_el)
  $add(root, head, stage)
  $add(dom, root)

  let destroyed = false,
    req_seq = 0,
    state = ST_LOAD,
    retry_sec = 0,
    timer_id = null,
    img_url = '',
    token = null,
    width = 350,
    height = 350,
    round_li = [],
    round_idx = 0,
    click_all_li = [],
    click_round_li = [],
    tr = null

  const timerClear = () => {
      if (timer_id) {
        clearTimeout(timer_id)
        timer_id = null
      }
    },
    badgeUndo = (idx) => {
      if (state !== ST_READY) return
      click_round_li = click_round_li.slice(0, idx)
      badgeRender(click_round_li, width, height, badgeUndo)
    },
    promptRender = () => {
      if (!tr) return
      const { retry_in, refresh, img_alt } = tr,
        round = round_li[round_idx]
      $label(ref_btn, refresh)
      $attr(img_el, 'alt', img_alt)
      $attr(img_el, 'aria-label', img_alt)
      $txt(title_el, titleText(state, round, tr))
      visualRender(state, round, state === ST_NET ? retry_in(retry_sec) : '')
    },
    stateSet = (next) => {
      state = next
      const active_cls = ST_CLS_LI[next]
      CLS_LI.forEach((cls) => $toggle(root, cls, cls === active_cls))
      promptRender()
    },
    stateReset = (next_state) => {
      timerClear()
      badgeClear()
      stateSet(next_state)
    },
    stateDelay = (next_state, delay_ms, onDone) => {
      stateReset(next_state)
      timer_id = setTimeout(onDone, delay_ms)
    },
    reqBegin = (next_state) => {
      const id = ++req_seq
      stateReset(next_state)
      return id
    },
    roundShow = (idx) => {
      round_idx = idx
      click_round_li = []
      badgeClear()
      const [, , , , webp] = round_li[idx],
        prev_url = img_url
      img_url = tipUri(TIP_WEBP, webp)
      $attr(img_el, 'src', img_url)
      urlRevoke(prev_url)
      stateSet(ST_READY)
    },
    failTrigger = () => {
      stateDelay(ST_FAIL, 950, () => {
        if (!destroyed) load()
      })
    },
    retryTick = () => {
      if (destroyed) return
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
    load = async () => {
      retry_sec = 0
      token = null
      round_li = []
      round_idx = 0
      click_all_li = []
      click_round_li = []
      const id = reqBegin(ST_LOAD)

      try {
        const [status, raw] = await binFetch(
          create_url,
          'GET',
          null,
          browser_id
        )
        if (destroyed || id !== req_seq) return
        if (status !== 200) {
          netFailTrigger()
          return
        }
        const [tok, r_li, cap_w, cap_h] = challengeDecode(raw)
        token = tok
        round_li = r_li
        width = cap_w
        height = cap_h
        $style(stage, 'aspect-ratio:' + cap_w + '/' + cap_h)
        roundShow(0)
      } catch {
        if (!destroyed && id === req_seq) netFailTrigger()
      }
    },
    verify = async () => {
      const id = reqBegin(ST_VERIFY)

      try {
        const frame = clickEncode(token, click_all_li),
          [status, res_u8] = await binFetch(
            verify_url,
            'POST',
            frame,
            browser_id
          )
        if (destroyed || id !== req_seq) return
        if (status === 200) {
          stateDelay(ST_OK, 550, () => {
            if (!destroyed) onPass?.(res_u8)
          })
        } else if (status === 0 || status >= 500) {
          netFailTrigger()
        } else {
          failTrigger()
        }
      } catch {
        if (!destroyed && id === req_seq) netFailTrigger()
      }
    },
    un_ref = $on(ref_btn, 'tap', () => {
      if (state === ST_LOAD || state === ST_VERIFY || state === ST_OK) return
      load()
    }),
    un_tap = $on(stage, 'tap', (evt) => {
      if (state !== ST_READY) return
      const [, click_cnt] = round_li[round_idx]
      click_round_li.push(
        coordByTap(evt, stage.getBoundingClientRect(), width, height)
      )
      badgeRender(click_round_li, width, height, badgeUndo)
      if (click_round_li.length >= click_cnt) {
        click_all_li.push(...click_round_li)
        if (round_idx + 1 < round_li.length) {
          roundShow(round_idx + 1)
        } else {
          verify()
        }
      }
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
        tip_trace,
        img_alt
      ) => {
        tr = {
          loading,
          verifying,
          ok,
          fail,
          load_fail,
          retry_in,
          refresh,
          tip_icon,
          tip_trace,
          img_alt
        }
        promptRender()
      }
    )

  load()

  return $un(
    [
      () => {
        destroyed = true
      },
      timerClear,
      () => urlRevoke(img_url),
      visualClear,
      badgeClear,
      un_i18n,
      un_ref,
      un_tap
    ],
    () => $rm(dom, root)
  )
}

// Open CAPTCHA inside frosted glass Box modal and resolve with backend response bytes or undefined
export const captchaOpen = (
  create_url,
  verify_url,
  browser_id,
  binFetch,
  pop_dom
) => {
  argAssert(create_url, verify_url, browser_id, binFetch)
  return new Promise((resolve) => {
    let close_box = null
    close_box = Box(
      (card) =>
        Captcha(
          card,
          create_url,
          verify_url,
          browser_id,
          binFetch,
          (res_u8) => {
            resolve(res_u8)
            close_box()
          }
        ),
      pop_dom,
      {
        cls: C_MODAL,
        onClose: resolve.bind(null, undefined)
      }
    )
  })
}

export default Captcha
