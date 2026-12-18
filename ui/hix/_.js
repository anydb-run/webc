import { optionsNew, setter } from '../rx/_.js'
import { STATUS } from './err.js'
import {
  baseUrl,
  init,
  setCaptcha,
  setFetch,
  setSignin,
  statusSetter,
  transport
} from './client.js'
import {
  STATE_OK,
  STATE_STREAM_ITEM,
  STATE_STREAM_END,
  STATE_ERR,
  STATE_CAPTCHA,
  STATE_NEED_SIGNIN,
  STATE_NO_PERMISSION,
  STATE_RATE_LIMIT,
  STATE_TIMEOUT,
  STATE_MISS_FUNC,
  STATE_ARGS_INVALID,
  STATE_BATCH_LIMIT,
  STATE_INTERNAL,
  STATE_MIDDLEWARE_ERR,
  EXTRA_CAPTCHA_ANSWER
} from './state.js'
import unaryNew from './req.js'
import streamRun from './stream.js'

export { baseUrl, init, setCaptcha, setFetch, setSignin, transport }
export {
  STATE_OK,
  STATE_STREAM_ITEM,
  STATE_STREAM_END,
  STATE_ERR,
  STATE_CAPTCHA,
  STATE_NEED_SIGNIN,
  STATE_NO_PERMISSION,
  STATE_RATE_LIMIT,
  STATE_TIMEOUT,
  STATE_MISS_FUNC,
  STATE_ARGS_INVALID,
  STATE_BATCH_LIMIT,
  STATE_INTERNAL,
  STATE_MIDDLEWARE_ERR,
  EXTRA_CAPTCHA_ANSWER
}

export const ERR_STATE = 0,
  ERR_PAYLOAD = 1,
  statusOf = (err) => err?.[STATUS],
  DEFAULT_BATCH_LEN = 64,
  DEFAULT_BATCH_BYTE = 256 * 1024,
  reqOptions = () =>
    optionsNew((update) => ({
      setSignal: (signal) => update({ signal }),
      setHeaders: (headers) => update({ headers }),
      setExtras: (extra_li) => update({ extra_li })
    }))

let limit, bytes

const positive = (apply) => {
  const assign = setter(apply)
  return (value) => {
    if (value > 0 || value === null) return assign(value)
  }
}

export const net = (url, init) => transport()(url, init),
  setBatchLimit = /*#__PURE__*/ positive((value) => (limit = value)),
  setBatchBytes = /*#__PURE__*/ positive((value) => (bytes = value)),
  setOnOk = /*#__PURE__*/ statusSetter(STATE_OK),
  setOnStreamItem = /*#__PURE__*/ statusSetter(STATE_STREAM_ITEM),
  setOnStreamEnd = /*#__PURE__*/ statusSetter(STATE_STREAM_END),
  setOnErr = /*#__PURE__*/ statusSetter(STATE_ERR),
  setOnCaptcha = /*#__PURE__*/ statusSetter(STATE_CAPTCHA),
  setOnNeedSignin = /*#__PURE__*/ statusSetter(STATE_NEED_SIGNIN),
  setOnNoPermission = /*#__PURE__*/ statusSetter(STATE_NO_PERMISSION),
  setOnRateLimit = /*#__PURE__*/ statusSetter(STATE_RATE_LIMIT),
  setOnTimeout = /*#__PURE__*/ statusSetter(STATE_TIMEOUT),
  setOnMissFunc = /*#__PURE__*/ statusSetter(STATE_MISS_FUNC),
  setOnArgsInvalid = /*#__PURE__*/ statusSetter(STATE_ARGS_INVALID),
  setOnBatchLimit = /*#__PURE__*/ statusSetter(STATE_BATCH_LIMIT),
  setOnInternal = /*#__PURE__*/ statusSetter(STATE_INTERNAL),
  setOnMiddlewareErr = /*#__PURE__*/ statusSetter(STATE_MIDDLEWARE_ERR)

const call = /*#__PURE__*/ unaryNew(
  () => limit ?? DEFAULT_BATCH_LEN,
  () => bytes ?? DEFAULT_BATCH_BYTE
)

export const req = /*#__PURE__*/ call.bind(null, false),
  reqCap = /*#__PURE__*/ call.bind(null, true),
  stream = /*#__PURE__*/ streamRun.bind(null, false),
  streamCap = /*#__PURE__*/ streamRun.bind(null, true)
