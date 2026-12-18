import { langWait } from '../../ui/$i18n/_.js'
import data_li from '@webc.site/inline'
import { LANG_LI, ROUTE_LI } from '@webc.site/meta'
import { RT_NOT_FOUND, RT_OK } from '../../ui/router/_.js'
import { pageLoadMake } from './common.js'

const sideLoad = (lang, id) => data_li[LANG_LI.indexOf(lang)][0][id],
  pageFetch = (lang, out) => {
    const page = data_li[LANG_LI.indexOf(lang)][1][ROUTE_LI.indexOf(out)]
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
