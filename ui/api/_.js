import captcha from '../Captcha.hix/default.js'
import { $un } from '../dom/_.js'
import rpc from '../hix/default.js'
import http from '../net/default.js'
import signin from '../Auth.hix/default.js'

// Each binding owns its cleanup, even when a later site replaces it.
export const init = (url) => {
  const [send, offHttp] = http(url)
  return $un([offHttp, rpc(url, send), captcha(), signin()])
}
