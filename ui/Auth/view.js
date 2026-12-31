import '../Btn/_.js'
import { lazySlot } from '../lazyMount/_.js'
import skeleton from '../Load/skeleton.js'
import onText, {
  T_ACCOUNT_TITLE,
  T_ADD,
  T_BACK,
  T_EMPTY,
  T_FAILED,
  T_INVALID,
  T_INVALID_CODE,
  T_NOT_REGISTERED,
  T_RETRY,
  T_WAITING
} from './text.js'
import { hook } from '../rx/_.js'
import StepNav from '../StepNav/_.js'
import request, { FAILED } from '../dom/request.js'
import {
  AC_LOAD,
  canLogin,
  CH_LOGIN_LI,
  CL_MODE,
  EMAIL,
  EXITED,
  MANAGE,
  NOT_REGISTERED,
  OA_LIST,
  PHONE,
  PLUG_CHANNEL,
  PLUG_OAUTH,
  PROVIDER,
  P_ID,
  P_KIND,
  REJECTED,
  RESET,
  SIGNUP,
  SMS,
  S_AGREEMENT,
  S_ON_PLUGIN,
  S_PLUGIN_LI,
  S_READ,
  S_REFRESH,
  S_WITH_ACTIONS,
  U_ID,
  U_STATE
} from '../user/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $loadBox,
  $new,
  $on,
  $rm,
  $txt,
  $un,
  $unPush
} from '../dom/_.js'
import { actionBar, actionBtn, addBtn, mainBtn } from '../dom/action.js'
import formBind from './js/form.js'
import loginTab from './js/loginTab.js'
import {
  accountPlug,
  actionChannelLi,
  loginChannelLi,
  needsTabs
} from './js/plug.js'

const plugSig = (plugin_li) =>
  plugin_li
    .map((plug) => {
      const kind = plug[P_KIND]
      if (kind === PLUG_CHANNEL)
        return (
          plug[P_ID] +
          ':' +
          plug[CH_LOGIN_LI].map((item) => item[CL_MODE]).join(',')
        )
      if (kind === PLUG_OAUTH) return plug[P_ID] + ':' + plug[OA_LIST].length
      return plug[P_ID] + ':' + kind
    })
    .join('|')

// Keep labels reactive without replacing inputs, focus or countdown timers.
export default (session, onAccounts, modal, dom, onDone) => {
  const refresh = () => session[S_REFRESH](),
    read = () => session[S_READ](),
    getPlugins = () => session[S_PLUGIN_LI](),
    onPlugin = (fn) => session[S_ON_PLUGIN](fn),
    root = modal ? $div('AuthBody') : dom,
    feedback = $div('AuthMessage'),
    nav = StepNav(root),
    [subscribe, emit] = hook(true)
  let text = [],
    body,
    un_li,
    settings_uid,
    message,
    closed = false,
    busy = false,
    accounts = true,
    deferred,
    syncBack,
    list
  $attr(feedback, 'role', 'status')
  $add(root, feedback)
  if (modal) $add(dom, root)

  const notice = (key) => {
      message = key
      $txt(feedback, key == null ? '' : text[key])
      $attr(feedback, 'data-status', key != null ? String(key) : null)
    },
    bind = (fn) => un_li.push(subscribe(fn)),
    action = (parent, key, click, btn = $btn('AuthLink')) => {
      if (key != null) bind((t) => $txt(btn, t[key]))
      un_li.push(
        $on(btn, 'tap', () => {
          if (!busy) click()
        })
      )
      $add(parent, btn)
      return btn
    },
    page = (key, active_ch, mode, onBack, back_key = T_BACK, onChange) => {
      const settings = key === 'settings',
        is_account = key == null || key === T_ACCOUNT_TITLE,
        next = $new(settings ? 'section' : 'form', 'Auth InputStack'),
        [header, cleanup] = nav.open(next, onBack)
      un_li = cleanup
      body = next
      notice()
      if (!settings)
        bind((t) =>
          $attr(
            modal ? dom : body,
            'aria-label',
            t[is_account ? T_ACCOUNT_TITLE : key]
          )
        )
      un_li.push($on(body, 'input', () => notice()))
      const step = [body, action, bind, un_li],
        login_ch_li = mode && loginChannelLi(getPlugins())
      if (modal && (settings || ((!mode || !login_ch_li.length) && !onBack))) {
        $attr(body, 'tabindex', -1)
        body.focus({ preventScroll: true })
      }
      accounts = is_account
      syncBack = settings_uid = undefined
      if (is_account || settings) return step

      const { head, init, setBack } = header(),
        tabs = Boolean(active_ch && mode && needsTabs(login_ch_li))
      bind((t) =>
        init(tabs ? '' : t[key], onBack ? t[back_key] : t[T_ACCOUNT_TITLE])
      )
      if (mode) {
        syncBack = () =>
          setBack(accountPlug(getPlugins()) && list.length ? show : undefined)
        syncBack()
      }
      if (tabs)
        step.push(
          loginTab(head, login_ch_li, active_ch, mode, onChange, bind, un_li)
        )
      return step
    },
    settingsOpen = (mountSettings, uid, bindTitle) => {
      if (busy) return
      page('settings', null, null, show, T_ACCOUNT_TITLE)
      settings_uid = uid
      if (bindTitle)
        un_li.push(
          bindTitle((title) => $attr(modal ? dom : body, 'aria-label', title))
        )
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
      if (result === FAILED || result == null) return notice(T_FAILED)
      if (result === NOT_REGISTERED) {
        if (
          (mode === EMAIL || mode === PHONE || mode === SMS || provider) &&
          actionChannelLi(getPlugins(), SIGNUP).length
        ) {
          edit(SIGNUP, provider ? '' : arg_li[0])
        } else notice(T_NOT_REGISTERED)
        return
      }
      if (!(result > REJECTED)) {
        notice(
          mode === EMAIL || mode === PHONE
            ? T_INVALID
            : mode === SIGNUP || mode === RESET || mode === SMS
              ? T_INVALID_CODE
              : T_FAILED
        )
        return
      }
      if (mode !== MANAGE) notice()
      return result
    },
    [edit, clearDraft] = formBind(
      getPlugins,
      page,
      run,
      notice,
      modal,
      session[S_AGREEMENT]
    ),
    show = () => {
      const plugin_li = getPlugins(),
        acc = accountPlug(plugin_li),
        add = canLogin(plugin_li)
      if (acc && list.length) {
        const step = page(null),
          exit = list.some((row) => row[U_STATE] !== EXITED)
        return lazySlot(
          body,
          un_li,
          acc[AC_LOAD],
          (render) =>
            session[S_WITH_ACTIONS](render, {
              list,
              plugin_li,
              step,
              run,
              edit,
              settingsOpen,
              add,
              exit
            }),
          skeleton(
            list.length,
            add || exit ? 'SkeletonAccounts WithActions' : 'SkeletonAccounts'
          )
        )
      }
      if (add) return edit(0)
      page(T_ACCOUNT_TITLE)
      notice(T_EMPTY)
    },
    wait = () => {
      page(T_ACCOUNT_TITLE)
      const loading = $loadBox(body)
      bind((t) => $attr(loading, 'aria-label', t[T_WAITING]))
    },
    load = () => {
      list = undefined
      wait()
      clearDraft()
    },
    // Keep live forms intact and apply a peer update if a local action fails.
    update = (rows, render = show) => {
      list = rows
      if (
        settings_uid &&
        !rows.some(
          (row) => row[U_ID] === settings_uid && row[U_STATE] !== EXITED
        )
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
      page(T_ACCOUNT_TITLE)
      notice(T_FAILED)
      const add = canLogin(getPlugins()),
        bar = actionBar('AuthActions')
      if (add) action(bar, T_ADD, () => edit(0), addBtn())
      $add(body, bar)
      const retry = add ? actionBtn() : mainBtn()
      action(
        bar,
        T_RETRY,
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
  clearDraft()
  const cleanup = [un_text, nav.unmount]
  let last_sig
  cleanup.push(
    onPlugin((plugin_li) => {
      const next_sig = plugSig(plugin_li)
      if (last_sig === undefined) {
        last_sig = next_sig
        return
      }
      if (next_sig === last_sig) return
      last_sig = next_sig
      if (!busy && !closed && list !== undefined) show()
    }),
    onAccounts((rows) => (rows ? update(rows) : update([], failed)))
  )
  // A replayed snapshot can open the real step without a temporary form.
  if (list === undefined) wait()
  return $un(cleanup, () => {
    closed = true
    if (modal) $rm(root)
  })
}
