import { langWait } from '@webc.site/i18n'
import { RT_NET_ERR, RT_NOT_FOUND, RT_OK } from '../../ui/router/_.js'
import { pageLoadMake } from './common.js'

const DEV_DATA_PFX = '/_d/',
  SITE_RELOAD_PATH = '/_site_reload',
  SKIP_LI = ['/_d/', '/_i18n/', '/_site_reload', '/static/', '/c/', '/font/'],
  jsonFetch = async (url, signal) => {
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
    const [code, data] = await jsonFetch(
      DEV_DATA_PFX + encodeURIComponent(lang) + '/_' + side_id,
      signal
    )
    return code === RT_OK ? data : null
  },
  pageLoad = pageLoadMake(
    (lang, out, signal) =>
      jsonFetch(DEV_DATA_PFX + encodeURIComponent(lang) + '/' + out, signal),
    sideLoad
  ),
  langReady = (lang) => langWait(lang, 'site'),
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
