import { langWait } from '@webc.site/ui/$i18n/_.js'
import data_li from '@webc.site/inline'
import { LANG_IDX, ROUTE_IDX } from '@webc.site/meta'
import { RT_NOT_FOUND, RT_OK } from '@webc.site/ui/router/_.js'
import { pageLoadMake } from './common.js'

const sideLoad = (lang, id) => data_li[LANG_IDX.get(lang)][0][id],
  pageFetch = (lang, out) => {
    const page = data_li[LANG_IDX.get(lang)][1][ROUTE_IDX.get(out)]
    return page ? [RT_OK, page] : [RT_NOT_FOUND, null]
  }

export default [
  pageLoadMake(pageFetch, sideLoad),
  sideLoad,
  langWait,
  null,
  [],
  true
]
