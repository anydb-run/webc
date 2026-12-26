import { RT_NET_ERR, RT_NOT_FOUND, RT_OK } from '@webc.site/ui/router/_.js'
import { P_SIDE, VIEW_404 } from '../proto.js'

export const jsonFetch = async (url, signal) => {
    const res = await fetch(url, { signal, credentials: 'omit' })
    if (res.status === 404) return [RT_NOT_FOUND, null]
    if (!res.ok) return [RT_NET_ERR, res.status]
    return [RT_OK, await res.json()]
  },
  // Let the router or search dialog retry a failed catalog request.
  sideData = ([code, data]) => {
    if (code === RT_NET_ERR) throw new Error('HTTP ' + data)
    return data
  },
  pageLoadMake = (pageFetch, sideLoad) => async (lang, out, signal) => {
    const [code, page_li] = await pageFetch(lang, out, signal)
    if (code === RT_NOT_FOUND)
      return [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0, '']]
    if (code !== RT_OK) return [RT_NET_ERR, page_li]
    const side_id = page_li[P_SIDE]
    return [
      RT_OK,
      page_li,
      side_id ? await sideLoad(lang, side_id, signal) : null
    ]
  }
