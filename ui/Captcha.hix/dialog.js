import captchaBox from '../Captcha/Box.js'
import { lazyDialog } from '../lazyMount/_.js'

export default (signal, modules, fetchChallenge, raw, send) => {
  const mount = (card, done) =>
    lazyDialog(
      card,
      modules,
      ([
        { default: Captcha, PASS, RETRY },
        { challengeDecode, clickEncode }
      ]) => {
        const decode = (data) =>
            data.length ? challengeDecode(data) : undefined,
          load = async (signal) =>
            challengeDecode(await fetchChallenge(signal)),
          submit = async (seed, click_li) => {
            const next = await send(clickEncode(seed, click_li))
            return next === true ? [PASS] : [RETRY, decode(next)]
          }
        return Captcha(card, load, submit, done, decode(raw))
      }
    )
  return captchaBox(mount)(signal)
}
