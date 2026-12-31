import { setter } from '../rx/_.js'
import { LANG } from '../$i18n/_.js'

let base, customFetch, onError

const assignBase = /*#__PURE__*/ setter((value) => (base = value)),
  API_RE = /^https?:\/\/[^/?#\s\\@]+(?:\/[^?#\s\\]*)?$/i,
  // Response.ok already covers the entire 2xx range.
  OPAQUE = 0,
  MOVED = 301,
  NOT_MODIFIED = 304,
  apiStatus = (status) =>
    status === OPAQUE || status === MOVED || status === NOT_MODIFIED,
  rawStatus = () => true,
  urlLabel = (url) => {
    const address = URL.parse(url, globalThis.location?.href)
    return address ? address.host + address.pathname : url.split(/[?#]/, 1)[0]
  },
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
  netError = (url, err) => {
    if (err?.name !== 'AbortError') onError?.(urlLabel(url), err)
  },
  // Some panels own both transport errors and HTTP status handling.
  rawFetch = (url, init) => (customFetch ?? fetch)(url, init),
  // Report transport failures once. Callers still own their response protocol.
  netFetch = async (url, init, accepts) => {
    let res
    try {
      res = await rawFetch(url, init)
    } catch (err) {
      if (!init?.signal?.aborted) netError(url, err)
      throw err
    }
    if (!res.ok && !init?.signal?.aborted && !accepts?.(res.status))
      netError(url, res.status)
    return res
  },
  // The connection can fail after the headers arrive. Parsing errors stay local.
  netRead = async (res, task, signal) => {
    try {
      return await task
    } catch (err) {
      if (!signal?.aborted && err?.constructor === TypeError)
        netError(res.url, err)
      throw err
    }
  },
  langFetch = (url, init = {}, accepts) => {
    if (!LANG) return netFetch(url, init, accepts)
    const hdr = new Headers(init.headers)
    if (!hdr.has('accept-language')) hdr.set('accept-language', LANG)
    return netFetch(url, { ...init, headers: hdr }, accepts)
  },
  apiUrl = (path) => {
    if (!base) throw new Error('Call init(url) before making HTTP requests')
    if (!path.startsWith('/') || path.startsWith('//')) {
      throw new TypeError('Expected an API path starting with /')
    }
    return base + path
  },
  fReq = async (path, init) => {
    const res = await langFetch(apiUrl(path), initOpt(init), apiStatus)
    if (!res.ok && !apiStatus(res.status)) throw res
    return res
  },
  fTxt = async (path, init) => {
    const res = await fReq(path, init)
    return netRead(res, res.text(), init?.signal)
  },
  fJson = async (path, init) => {
    const txt = await fTxt(path, init)
    if (txt.length) return JSON.parse(txt)
  },
  fBin = async (path, init) => {
    const res = await fReq(path, init)
    return netRead(res, res.bytes(), init?.signal)
  },
  fRaw = async (path, init) => {
    const res = await langFetch(apiUrl(path), initOpt(init), rawStatus)
    return [res.status, await netRead(res, res.bytes(), init?.signal)]
  }
