// Encode outgoing calls and normalize per-request options.

import { bytes, struct, u8, u32, vec } from '@i18n.site/icode/encode.js'
import { EXTRA_CAPTCHA_ANSWER } from './state.js'

const EMPTY_LIST = [],
  EMPTY_OPT = { extra_li: EMPTY_LIST },
  callCodec = () =>
    struct([vec(u32), vec(u32), vec(bytes), vec(struct([u8, bytes]))]),
  CALL_LI = /*#__PURE__*/ callCodec(),
  // Replace a retry extension without mutating the original request.
  extraBuild = (extra_li, retry) => {
    if (!extra_li.length) return retry ? [retry] : EMPTY_LIST
    const seen = new Set()
    for (const [kind, data] of extra_li) {
      if (!Number.isInteger(kind) || kind < 1 || kind > 255 || seen.has(kind)) {
        throw new TypeError('Expected unique RPC extension tags from 1 to 255')
      }
      if (kind === EXTRA_CAPTCHA_ANSWER && !data.length)
        throw new TypeError('Empty CAPTCHA answer')
      seen.add(kind)
    }
    if (!retry) return extra_li
    const next = extra_li.filter(([kind]) => kind !== retry[0])
    next.push(retry)
    return next
  }

// Snapshot request metadata before batching. Only payload bytes stay borrowed.
export const optRead = (options) => {
    if (!options) return EMPTY_OPT
    const { signal, headers = EMPTY_LIST, extra_li = EMPTY_LIST } = options
    return {
      signal,
      headers: headers.length ? new Headers(headers) : undefined,
      extra_li: extra_li.length
        ? extra_li.map(([kind, data]) => [kind, data])
        : EMPTY_LIST
    }
  },
  /** Computes the batching key so only identical header sets share one PUT. */
  bucketKey = (url, opt) => {
    const headers = opt.headers
    return headers ? url + '\u0000' + JSON.stringify([...headers]) : url
  },
  captchaExtra = (answer) => {
    if (!answer.length)
      throw new TypeError('captcha handler returned an empty answer')
    return [EXTRA_CAPTCHA_ANSWER, answer]
  },
  /** Dispatches one `PUT` RPC payload through the shared `net` transport. */
  rpcPut = (send, url, id_li, func_li, arg_li, opt, signal, retry) =>
    send(url, {
      method: 'PUT',
      credentials: 'include',
      headers: new Headers(opt.headers),
      body: CALL_LI([id_li, func_li, arg_li, extraBuild(opt.extra_li, retry)]),
      signal
    }),
  /** Runs a generated decoder or yields `undefined` when omitted (`0`). */
  decApply = (dec, payload) => (dec ? dec(payload) : undefined)
