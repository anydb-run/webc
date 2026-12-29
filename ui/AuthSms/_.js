import './_.styl'
import { $i18n } from '../$i18n/_.js'
import preload from '../preload/_.js'
import { PHONE, PLUG_CHANNEL, SMS, draftNew } from '../user/_.js'

const [loadView, cachedView] = preload(
    async () => (await import('./view.js')).default
  ),
  [loadSub, cachedSub] = preload(
    async () => (await import('./sub.js')).default
  ),
  textSub = (has_phone) => (apply) =>
    $i18n((phone_login, sms, signup_phone, reset_phone) =>
      apply([has_phone ? phone_login : sms, signup_phone, reset_phone])
    )

// Return a pluggable phone/SMS channel tuple for Auth.
export default (
  smsLogin,
  phoneLogin,
  send,
  reset,
  signup,
  phone_name = 'auth'
) => {
  let selection
  const has_phone = Boolean(phoneLogin),
    has_sms = Boolean(send && smsLogin),
    login_li = []
  if (has_phone) login_li.push([PHONE, false, phoneLogin])
  if (has_sms) login_li.push([SMS, true, smsLogin])
  const bindView = (fn) =>
      fn.bind(
        null,
        phone_name,
        () => selection,
        (val) => {
          selection = val
        }
      ),
    load = async () => bindView(cachedView() || (await loadView())),
    loadSync = () => {
      const cached = cachedView()
      return cached ? bindView(cached) : load()
    },
    sub = login_li.length > 1 ? () => cachedSub() || loadSub() : null,
    match = (via) => {
      if (via === SMS && has_sms) return SMS
      if ((via === PHONE || via === SMS) && has_phone) return PHONE
      if (via === PHONE && has_sms) return SMS
      return 0
    }
  return [
    PHONE,
    PLUG_CHANNEL,
    'AuthPhone',
    login_li,
    send,
    reset,
    signup,
    loadSync,
    textSub(has_phone),
    sub,
    match,
    draftNew(() => {
      selection = undefined
    })
  ]
}
