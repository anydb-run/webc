import './_.styl'
import { $i18n } from '../$i18n/_.js'
import preload from '../preload/_.js'
import { EMAIL, PLUG_CHANNEL, draftNew } from '../user/_.js'

const [loadView, cachedView] = preload(
    async () => (await import('./view.js')).default
  ),
  load = () => cachedView() || loadView(),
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
