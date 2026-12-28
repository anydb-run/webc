import { setter } from '../rx/_.js'
import { LANG } from '../$i18n/_.js'

let base, customFetch, onError

const assignBase = /*#__PURE__*/ setter((value) => (base = value)),
  API_RE = /^https?:\/\/[^/?#\s\\@]+(?:\/[^?#\s\\]*)?$/i,
  // Response.ok already covers the entire 2xx range.
  OPAQUE = 0,
  MOVED = 301,
  NOT_MODIFIED = 304,
  urlLabel = (url) => url.slice(url.indexOf('//') + 2),
  initOpt = (init) => ({ credentials: 'include', ...init })

export const init = (url) => {
    if (
      url?.constructor !== String ||
      !API_RE.test(url) ||
      !URL.canParse(url)
    ) {
      throw new TypeError('init requires a full HTTP(S) URL string')
    }
    return assignBase(url.replace(/\/+$/, ''))
  },
  setFetch = /*#__PURE__*/ setter((fn) => (customFetch = fn)),
  setOnError = /*#__PURE__*/ setter((fn) => (onError = fn)),
  langFetch = (url, init = {}) => {
    const baseFetch = customFetch ?? fetch
    if (!LANG) return baseFetch(url, init)
    const hdr = new Headers(init.headers)
    if (!hdr.has('accept-language')) hdr.set('accept-language', LANG)
    return baseFetch(url, { ...init, headers: hdr })
  },
  apiUrl = (path) => {
    if (!base) throw new Error('Call init(url) before making HTTP requests')
    if (!path.startsWith('/') || path.startsWith('//')) {
      throw new TypeError('Expected an API path starting with /')
    }
    return base + path
  },
  fReq = async (path, init) => {
    const full = apiUrl(path),
      opt = initOpt(init)
    let res
    try {
      res = await langFetch(full, opt)
    } catch (err) {
      if (err?.name !== 'AbortError') onError?.(urlLabel(full), err)
      throw err
    }
    const { status } = res
    if (
      !res.ok &&
      status !== OPAQUE &&
      status !== MOVED &&
      status !== NOT_MODIFIED
    ) {
      onError?.(urlLabel(full), status)
      throw res
    }
    return res
  },
  fTxt = async (path, init) => (await fReq(path, init)).text(),
  fJson = async (path, init) => {
    const txt = await fTxt(path, init)
    if (txt.length) return JSON.parse(txt)
  },
  fBin = async (path, init) => (await fReq(path, init)).bytes(),
  fRaw = async (path, init) => {
    const res = await langFetch(apiUrl(path), initOpt(init))
    return [res.status, await res.bytes()]
  }
