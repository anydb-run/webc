import './_.styl'
import '../../Btn/_.js'
import { $add, $btn, $div, $on, $rm, $span, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Input from '../../Input/_.js'
import Captcha, { captchaOpen } from '../_.js'

const DEFAULT_CREATE = 'http://127.0.0.1:8088/captcha?rounds=2',
  DEFAULT_VERIFY = 'http://127.0.0.1:8088/verify',
  DEFAULT_BID = 'webc-demo-browser',
  hexEncode = (u8) =>
    Array.from(u8, (byte) => byte.toString(16).padStart(2, '0')).join(''),
  binFetch = async (url, method, body, browser_id) => {
    const hdr = new Headers(),
      bid = typeof browser_id === 'string' ? browser_id : hexEncode(browser_id)
    hdr.set('X-Browser-Id', bid)
    if (body) hdr.set('Content-Type', 'application/octet-stream')
    const res = await fetch(
      url,
      body ? { method, headers: hdr, body } : { method, headers: hdr }
    )
    return [res.status, new Uint8Array(await res.arrayBuffer())]
  }

// Standalone CAPTCHA demo connected to configurable backend endpoints with explicit browser_id and binFetch
export default (dom) => {
  const wrap = $div('CaptchaDemo'),
    cfg_bar = $div('CfgBar'),
    [in_create, setCreate, un_create] = Input(cfg_bar, {
      val: DEFAULT_CREATE,
      type: 'url',
      cls: 'Sm Mono'
    }),
    [in_verify, setVerify, un_verify] = Input(cfg_bar, {
      val: DEFAULT_VERIFY,
      type: 'url',
      cls: 'Sm Mono'
    }),
    [in_bid, setBid, un_bid] = Input(cfg_bar, {
      val: DEFAULT_BID,
      type: 'text',
      cls: 'Sm Mono'
    }),
    btn_apply = $btn('Btn'),
    btn_modal = $btn('Btn Main'),
    slot = $div('CapSlot'),
    res_el = $span('PassOut Mono')

  $add(cfg_bar, btn_apply, btn_modal)
  $add(wrap, cfg_bar, slot, res_el)
  $add(dom, wrap)

  let destroyed = false,
    modal_open = false,
    un_cap = null,
    last_pass_u8 = null,
    txt_pass_none = '',
    passOkFn = null

  const passRender = () => {
      if (last_pass_u8 && passOkFn) {
        $txt(
          res_el,
          passOkFn(last_pass_u8.length, hexEncode(last_pass_u8).slice(0, 16))
        )
        return
      }
      $txt(res_el, txt_pass_none)
    },
    passShow = (pass_u8) => {
      last_pass_u8 = pass_u8
      passRender()
    },
    cfgArgLi = () => [
      in_create.value.trim(),
      in_verify.value.trim(),
      in_bid.value.trim()
    ],
    capMount = () => {
      un_cap?.()
      un_cap = null
      un_cap = Captcha(slot, ...cfgArgLi(), binFetch, passShow)
    },
    modalOpen = async () => {
      if (modal_open) return
      modal_open = true
      try {
        const tok = await captchaOpen(...cfgArgLi(), binFetch, dom)
        if (!destroyed && tok) passShow(tok)
      } finally {
        modal_open = false
      }
    },
    un_i18n = $i18n(
      (create_url, verify_url, browser_id, apply, box, pass_none, pass_ok) => {
        setCreate(create_url)
        setVerify(verify_url)
        setBid(browser_id)
        $txt(btn_apply, apply)
        $txt(btn_modal, box)
        txt_pass_none = pass_none
        passOkFn = pass_ok
        passRender()
      }
    )

  capMount()

  return $un(
    [
      un_i18n,
      un_create,
      un_verify,
      un_bid,
      $on(btn_apply, 'tap', capMount),
      $on(btn_modal, 'tap', modalOpen),
      () => un_cap?.()
    ],
    () => {
      destroyed = true
      un_cap = null
      $rm(dom, wrap)
    }
  )
}
