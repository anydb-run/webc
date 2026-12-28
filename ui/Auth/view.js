import '../Btn/_.js'
import Avatar from '../Avatar/_.js'
import onText from './text.js'
import { hook } from '../rx/_.js'
import StepNav from '../StepNav/_.js'
import request, { FAILED } from '../dom/request.js'
import {
  PROVIDER,
  MANAGE,
  NOT_REGISTERED,
  REJECTED,
  EMAIL,
  PHONE,
  SIGNUP,
  RESET,
  SMS,
  EXITED
} from './js/const.js'

import {
  $add,
  $attr,
  $btn,
  $div,
  $new,
  $on,
  $rm,
  $toggle,
  $txt,
  $un,
  $unPush
} from '../dom/_.js'
import { actionBtn, mainBtn } from '../dom/action.js'
import accountView, { accountBar } from './js/account.js'
import { channels, logins } from './js/channel.js'
import formBind from './js/form.js'
import loginTab from './js/loginTab.js'
import { canLogin } from './js/provider.js'

// Keep labels reactive without replacing inputs, focus or countdown timers.
export default (
  [, , refresh, , read, , withActions, agreementUrl],
  onAccounts,
  methods,
  providerLi,
  renderAvatar = Avatar,
  phone_name,
  modal,
  dom,
  onDone
) => {
  const root = modal ? $div('AuthBody') : dom,
    feedback = $div('AuthMessage'),
    nav = StepNav(root),
    [subscribe, emit] = hook(true)
  let text = {},
    body,
    un_li,
    settings_uid,
    message,
    closed = false,
    busy = false,
    accounts = false,
    deferred,
    syncBack,
    list = []
  $attr(feedback, 'role', 'status')
  $add(root, feedback)
  if (modal) $add(dom, root)

  const notice = (key) => {
      message = key
      const waiting = key === 'waiting'
      $toggle(feedback, 'Load', waiting)
      $attr(feedback, 'aria-label', waiting ? text.waiting : null)
      $txt(feedback, waiting ? '' : text[key])
      $attr(feedback, 'data-status', key)
    },
    bind = (fn) => un_li.push(subscribe(fn)),
    action = (parent, key, click, btn = $btn('AuthLink')) => {
      bind((t) => $txt(btn, t[key]))
      un_li.push(
        $on(btn, 'tap', () => {
          if (!busy) click()
        })
      )
      $add(parent, btn)
      return btn
    },
    page = (key, mode, onBack, back_key = 'back', mobile_mode) => {
      const settings = key === 'settings',
        next = $new(settings ? 'section' : 'form', 'Auth InputStack'),
        [header, cleanup] = nav.open(next, onBack)
      un_li = cleanup
      body = next
      notice()
      bind((t) => $attr(modal ? dom : body, 'aria-label', t[key]))
      un_li.push($on(body, 'input', () => notice()))
      const step = [body, action, bind, un_li],
        login_li = logins(methods),
        [login, phone, sms] = login_li
      if (modal && (settings || ((!mode || !login) && !onBack))) {
        $attr(body, 'tabindex', -1)
        body.focus({ preventScroll: true })
      }
      accounts = key === 'account_title'
      syncBack = settings_uid = undefined
      if (accounts || settings) return step

      const { head, init, setBack } = header(),
        tabs = mode && ((login && (phone || sms)) || (phone && sms))
      bind((t) =>
        init(tabs ? '' : t[key], onBack ? t[back_key] : t.account_title)
      )
      if (mode) {
        syncBack = () => setBack(list.length ? show : undefined)
        syncBack()
      }
      if (tabs) loginTab(head, mode, change, bind, un_li, login_li, mobile_mode)
      return step
    },
    settingsOpen = (mountSettings, uid) => {
      if (busy) return
      page('settings', null, show, 'account_title')
      settings_uid = uid
      $unPush(un_li, mountSettings(body, uid, refresh, show))
    },
    run = async (call, arg_li, mode, target) => {
      if (busy || closed) return
      busy = true
      const provider = mode === PROVIDER,
        focus = provider && document.activeElement
      if (!provider) notice()
      const result = await request(
        body,
        call,
        arg_li,
        target,
        mode === MANAGE ? refresh : null
      )
      busy = false
      const render = deferred
      deferred = null
      if (result?.constructor === Array) {
        if (!closed) onDone?.(result)
        if (!closed) load()
        void refresh()
        return
      }
      if (closed) return
      if (provider && result == null) {
        if (focus) focus.focus({ preventScroll: true })
        return
      }
      if (render) render()
      if (result === FAILED || result == null) return notice('failed')
      if (result === NOT_REGISTERED) {
        if (
          (mode === EMAIL || mode === PHONE || mode === SMS || provider) &&
          channels(methods, SIGNUP).length
        ) {
          edit(SIGNUP, provider ? '' : arg_li[0])
        } else notice('not_registered')
        return
      }
      if (!(result > REJECTED)) {
        notice(
          mode === EMAIL || mode === PHONE
            ? 'invalid'
            : mode === SIGNUP || mode === RESET || mode === SMS
              ? 'invalid_code'
              : 'failed'
        )
        return
      }
      if (mode !== MANAGE) notice()
      return result
    },
    [edit, change, clearDraft] = formBind(
      phone_name,
      methods,
      providerLi,
      page,
      run,
      notice,
      modal,
      agreementUrl
    ),
    show = () => {
      const providers = providerLi(),
        login_li = logins(methods)
      if (list.length)
        return withActions(
          accountView,
          list,
          login_li,
          providers,
          renderAvatar,
          page,
          run,
          edit,
          settingsOpen
        )
      if (canLogin(login_li, providers)) return edit(EMAIL)
      page('account_title')
      notice('empty')
    },
    load = () => {
      list = []
      page('account_title')
      clearDraft()
      notice('waiting')
    },
    // Keep live forms intact and apply a peer update if a local action fails.
    update = (rows, render = show) => {
      list = rows
      if (
        settings_uid &&
        !rows.some(([id, , state]) => id === settings_uid && state !== EXITED)
      )
        return render()
      if (!accounts) {
        syncBack?.()
        return
      }
      if (busy) deferred = render
      else render()
    },
    failed = () => {
      page('account_title')
      notice('failed')
      const add = canLogin(logins(methods), providerLi()),
        bar = accountBar(body, action, edit, add),
        retry = add ? actionBtn() : mainBtn()
      action(
        bar,
        'retry',
        () => {
          load()
          void read()
        },
        retry
      )
      if (modal) retry.focus({ preventScroll: true })
    },
    un_text = onText((next) => {
      text = next
      emit(text)
      notice(message)
    })
  load()
  const cleanup = [un_text, nav.unmount]
  cleanup.push(onAccounts((rows) => (rows ? update(rows) : update([], failed))))
  return $un(cleanup, () => {
    closed = true
    if (modal) $rm(root)
  })
}
