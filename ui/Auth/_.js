import './_.styl'
import { hook, setter } from '../rx/_.js'
import { $add, $div, $rm, $un } from '../dom/_.js'
import { lazyDialog, lazyView } from '../lazyMount/_.js'
import authBox from './Box.js'
import sessionNew, {
  INIT,
  WATCH,
  REFRESH,
  BROADCAST,
  READY
} from './js/session.js'
import {
  EMAIL,
  PHONE,
  SIGNUP,
  RESET,
  SMS,
  EXITED,
  SIGNIN,
  CURRENT,
  NOT_REGISTERED,
  REJECTED,
  ACCEPTED
} from './js/const.js'

export { EMAIL, PHONE, SIGNUP, RESET, SMS, EXITED, SIGNIN, CURRENT }
export { NOT_REGISTERED, REJECTED, ACCEPTED }

let email_login,
  email_send,
  email_reset,
  email_signup,
  phone_login,
  sms_login,
  sms_send,
  sms_reset,
  sms_signup,
  provider_login,
  provider_li = []

const credentials = (channel) =>
    channel === EMAIL
      ? [email_login, email_send, email_reset, email_signup]
      : [phone_login, sms_send, sms_reset, sms_signup, sms_login],
  providers = () => [provider_login, provider_li]

export const setEmail = /*#__PURE__*/ setter((login, send, reset, signup) => {
    email_login = login
    email_send = send
    email_reset = reset
    email_signup = signup
  }),
  setSms = /*#__PURE__*/ setter((sms, login, send, reset, signup) => {
    sms_login = sms
    phone_login = login
    sms_send = send
    sms_reset = reset
    sms_signup = signup
  }),
  setProvider = /*#__PURE__*/ setter((login, item_li = []) => {
    provider_login = login
    provider_li = item_li
  })

const viewLoad = () => import('./view.js'),
  renderNew =
    (session, methods, providerLi, renderAvatar, phone_name = 'auth') =>
    (modal, dom, done) => {
      const host = modal ? dom : $div('AuthBody'),
        // Replay the latest session result if it arrives before the view.
        [subscribe, emit] = hook(true),
        mount = ({ default: view }) =>
          view(
            session,
            subscribe,
            methods,
            providerLi,
            renderAvatar,
            phone_name,
            modal,
            host,
            done
          )
      if (!modal) $add(dom, host)
      const drop = modal
          ? lazyDialog(host, viewLoad, mount)
          : lazyView(host, viewLoad, mount),
        off = session[WATCH](
          (_, rows) => emit(rows),
          () => emit(null)
        )
      return $un([off, drop], modal ? undefined : () => $rm(host))
    },
  dialogNew = (render, session) =>
    authBox(render.bind(null, true), session[READY]),
  session = /*#__PURE__*/ sessionNew(),
  render = /*#__PURE__*/ renderNew(session, credentials, providers)

export const init = (...args) => session[INIT](...args),
  onAuth = (fn, fail) => session[WATCH](fn, fail),
  authRefresh = () => session[REFRESH](),
  setBroadcast = (name) => session[BROADCAST](name),
  Auth = (dom, done) => render(false, dom, done),
  authDialog = /*#__PURE__*/ dialogNew(render, session),
  authOpen = (dom) => authDialog(dom)[0],
  // Local demos bind their own session and never replace application callbacks.
  authBind = (methods, providerLi, renderAvatar, phone_name) => {
    const local = sessionNew(),
      [bind, watch, refresh, broadcast] = local,
      mount = renderNew(local, methods, providerLi, renderAvatar, phone_name)
    return [
      bind,
      watch,
      refresh,
      broadcast,
      mount.bind(null, false),
      dialogNew(mount, local)
    ]
  }

export default Auth
