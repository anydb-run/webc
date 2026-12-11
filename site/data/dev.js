import { langWait } from '@webc.site/i18n'
import { RT_NET_ERR, RT_NOT_FOUND, RT_OK } from '../../ui/router/_.js'
import { P_SIDE, SIDE_NONE, VIEW_404 } from '../proto.js'

const DEV_DATA_PFX = '/_d/',
  SITE_RELOAD_PATH = '/_site_reload',
  SKIP_LI = ['/_d/', '/_i18n/', '/_site_reload', '/static/', '/c/', '/font/'],
  fetchJson = async (url, signal) => {
    const res = await globalThis.fetch(url, {
      signal,
      credentials: 'omit'
    })
    if (res.status === 404) return [RT_NOT_FOUND, null]
    if (!res.ok) return [RT_NET_ERR, res.status]
    return [RT_OK, await res.json()]
  },
  sideLoad = async (lang, side_id, signal) => {
    if (!side_id) return null
    const [code, data] = await fetchJson(
      DEV_DATA_PFX + encodeURIComponent(lang) + '/_' + side_id,
      signal
    )
    return code === RT_OK ? data : null
  },
  pageLoad = async (lang, out, signal) => {
    const [code, page_li] = await fetchJson(
      DEV_DATA_PFX + encodeURIComponent(lang) + '/' + out,
      signal
    )
    if (code === RT_NOT_FOUND) return [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0]]
    if (code !== RT_OK || !Array.isArray(page_li)) {
      return [RT_NET_ERR, page_li]
    }
    const side_id = page_li[P_SIDE] || SIDE_NONE,
      side_li = side_id ? await sideLoad(lang, side_id, signal) : null
    return [RT_OK, page_li, side_li]
  },
  langReady = (lang) => langWait(lang, 'site'),
  // Subscribe to dev SSE reload stream and refresh active route in place
  onReady = (reloadFn) => {
    if (typeof globalThis.EventSource !== 'function') return () => {}
    const es = new globalThis.EventSource(SITE_RELOAD_PATH),
      stop = () => es.close()
    es.onmessage = ({ data }) => {
      if (data === 'reload') reloadFn()
    }
    globalThis.addEventListener?.('pagehide', stop, { once: true })
    return stop
  }

// Dev driver tuple: [pageLoad, sideLoad, langReady, onReady, skip_li]
export default [pageLoad, sideLoad, langReady, onReady, SKIP_LI]
