import { setter } from '../rx/_.js'
import { statusErr } from './err.js'
import { STATE_NEED_SIGNIN } from './state.js'
import prompt from './signin.js'

let base, customFetch, signin

export let solve

const listener = { __proto__: null },
  assignBase = /*#__PURE__*/ setter((url) => (base = url)),
  nativeFetch = (url, init) => fetch(url, init)

export const init = (url) => assignBase(url.replace(/\/+$/, '')),
  setFetch = /*#__PURE__*/ setter((fn) => (customFetch = fn)),
  setCaptcha = /*#__PURE__*/ setter((fn) => (solve = fn)),
  setSignin = /*#__PURE__*/ setter((fn) => (signin = fn)),
  baseUrl = () => {
    if (base === undefined)
      throw new Error('Call init(url) before using relative RPC routes')
    return base
  },
  transport = () => customFetch ?? nativeFetch,
  statusSetter = (state) => setter((fn) => (listener[state] = fn)),
  statusFail = (state, payload) => {
    const err = statusErr(state, payload)
    if (state === STATE_NEED_SIGNIN && signin) void prompt(signin)
    try {
      const onStatus = listener[state]
      onStatus?.(payload, err)
    } catch {
      // A listener must not replace the rejection it observes.
    }
    return err
  },
  urlJoin = (route) => {
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(route) || route.startsWith('//'))
      return route
    return baseUrl() + '/' + route.replace(/^\/+/, '')
  }
