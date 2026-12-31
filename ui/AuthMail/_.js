import './_.styl'
import { $i18n } from '../$i18n/_.js'
import { $attr } from '../dom/_.js'
import { loadCached } from '../preload/_.js'
import { EMAIL, PLUG_CHANNEL, draftNew } from '../user/_.js'

const mount = ({ default: Input, inputRequired }, body, account, un_li) => {
    const [input, init, drop] = Input(body, account, 'email')
    inputRequired(input)
    input.name ||= 'email'
    $attr(input, 'autocomplete', 'username')
    un_li.push(
      drop,
      $i18n((email) => init(email))
    )
    return [input, () => input.value.trim()]
  },
  load = /*#__PURE__*/ loadCached(async () =>
    mount.bind(null, await import('../Input/_.js'))
  ),
  textSub = (apply) =>
    $i18n((mail_login, signup_email, reset_email) =>
      apply([mail_login, signup_email, reset_email])
    )

// Return a pluggable email channel tuple for Auth.
export default (login, send, reset, signup) => [
  EMAIL,
  PLUG_CHANNEL,
  'AuthEmail',
  login ? [[EMAIL, false, login]] : [],
  send,
  reset,
  signup,
  load,
  textSub,
  null,
  (via) => (via === EMAIL && login ? EMAIL : 0),
  draftNew()
]
