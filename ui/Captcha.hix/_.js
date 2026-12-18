import '../Load/_.js'
import { $loadWait, $un } from '../dom/_.js'
import { setCaptcha } from '../hix/_.js'
import { loadOnce } from '../preload/_.js'
import captchaSolver from './solver.js'

// Warm the challenge alongside the shell, only at the front of the queue.
const modules = /*#__PURE__*/ loadOnce(() =>
    Promise.all([import('../Captcha/_.js'), import('./codec.js')])
  ),
  open = async (fetchChallenge, raw, send, signal) => {
    void modules()
    const { default: dialog } = await $loadWait(import('./dialog.js'), signal)
    if (!signal.aborted)
      return dialog(signal, modules, fetchChallenge, raw, send)
  }

export const init = (fetchChallenge) => {
  const [solve, abort] = captchaSolver(),
    onCaptcha = (raw, signal, send) =>
      solve(open.bind(null, fetchChallenge, raw, send), signal)
  return $un([abort, setCaptcha(onCaptcha)])
}
