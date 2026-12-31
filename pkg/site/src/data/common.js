import { netFetch, netRead } from '@webc.site/ui/net/_.js'
import { RT_NET_ERR, RT_NOT_FOUND, RT_OK } from '@webc.site/ui/router/_.js'
import { VIEW_404, viewSideId } from '../proto.js'

const missing = (status) => status === 404

export const jsonFetch = async (url, signal) => {
    const res = await netFetch(url, { signal, credentials: 'omit' }, missing)
    if (missing(res.status)) return [RT_NOT_FOUND, null]
    if (!res.ok) return [RT_NET_ERR, res.status]
    return [RT_OK, await netRead(res, res.json(), signal)]
  },
  sideData = ([code, data]) => {
    if (code === RT_NET_ERR) throw new Error('HTTP ' + data)
    return data
  },
  pageMissing = () => [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0, '']],
  pageLoadMake =
    (pageFetch, sideLoad, route_idx, boot_li) => async (lang, out, signal) => {
      const idx = route_idx.get(out)
      if (idx === undefined) return pageMissing()
      const [view] = boot_li[idx],
        id = viewSideId(view, out),
        task = pageFetch(lang, out, signal, idx),
        ac = id ? new AbortController() : null
      try {
        // Observe side errors immediately but let the page decide the route status.
        const side = id
            ? Promise.allSettled([
                sideLoad(lang, id, AbortSignal.any([signal, ac.signal]))
              ])
            : null,
          [code, page] = await task
        if (code === RT_NOT_FOUND) return pageMissing()
        if (code !== RT_OK) return [code, page]
        if (!side) return [RT_OK, page, null]
        const [result] = await side
        if (result.status === 'rejected') throw result.reason
        return [RT_OK, page, result.value]
      } finally {
        ac?.abort()
      }
    }
