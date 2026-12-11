import { RT_NET_ERR, RT_NOT_FOUND, RT_OK } from '../../ui/router/_.js'
import { P_SIDE, SIDE_NONE, VIEW_404 } from '../proto.js'

// Build a page loader from a page fetch and a side loader
export const pageLoadMake =
  (pageFetch, sideLoad) => async (lang, out, signal) => {
    const [code, page_li] = await pageFetch(lang, out, signal)
    if (code === RT_NOT_FOUND) return [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0]]
    if (code !== RT_OK) return [RT_NET_ERR, page_li]
    const side_id = page_li[P_SIDE] || SIDE_NONE
    return [
      RT_OK,
      page_li,
      side_id ? await sideLoad(lang, side_id, signal) : null
    ]
  }
