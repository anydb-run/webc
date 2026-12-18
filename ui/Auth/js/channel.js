import { $add, $div, $iconBtn, $on, $span, $txt } from '../../dom/_.js'
import { EMAIL, PHONE, SIGNUP } from './const.js'

// A reset must lead to a usable password login on the same channel.
export const channels = (methods, mode) =>
    [PHONE, EMAIL].filter((channel) => {
      const [login, send, reset, signup] = methods(channel)
      return send && (mode === SIGNUP ? signup : login && reset)
    }),
  logins = (methods) => {
    const [email] = methods(EMAIL),
      [phone, send, , , sms] = methods(PHONE)
    return [email, phone, send && sms]
  }

export default (page, back, selected, choose, purpose) => {
  const [body, , bind, un_li] = page(purpose + '_way', null, back),
    list = $div('AuthMethods'),
    option = (channel, cls, key) => {
      const btn = $iconBtn('Btn AuthMethod ' + cls),
        label = $span()
      bind((t) => $txt(label, t[purpose + '_' + key]))
      $add(btn, label, $span('AuthEnter'))
      $add(list, btn)
      un_li.push($on(btn, 'tap', choose.bind(null, channel)))
      if (channel === selected) btn.focus({ preventScroll: true })
    }
  $add(body, list)
  option(PHONE, 'AuthPhone', 'phone')
  option(EMAIL, 'AuthEmail', 'email')
}
