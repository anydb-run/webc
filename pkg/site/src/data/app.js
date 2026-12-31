import { langWait } from '@webc.site/ui/$i18n/_.js'
import data_li from '@webc.site/inline'
import { LANG_IDX, ROUTE_IDX } from '@webc.site/meta'
import { RT_OK } from '@webc.site/ui/router/_.js'
import searchList from './search.js'
import { P_SIDE, SIDE_SEARCH } from '../proto.js'
import { pageMissing } from './common.js'

const sideLoad = async (lang, id, signal) => {
    signal?.throwIfAborted()
    const [side_li, page_li] = data_li[LANG_IDX.get(lang)],
      data = side_li[id]
    if (id !== SIDE_SEARCH) return data ?? null
    return searchList(data, (out) => page_li[ROUTE_IDX.get(out)])
  },
  pageLoad = (lang, out) => {
    const [side_li, page_li] = data_li[LANG_IDX.get(lang)],
      page = page_li[ROUTE_IDX.get(out)]
    return page ? [RT_OK, page, side_li[page[P_SIDE]]] : pageMissing()
  }

export default [pageLoad, sideLoad, langWait, null, [], true]
