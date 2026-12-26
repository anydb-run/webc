import cachedLoad from '@webc.site/ui/rx/cache.js'
import { langWait } from '@webc.site/ui/$i18n/_.js'
import { moduleLoad } from '@webc.site/ui/$i18n/load.js'
import { DATA_BASE, LANG_IDX, PACK_LI, ROUTE_IDX } from '@webc.site/meta'
import { RT_NOT_FOUND } from '@webc.site/ui/router/_.js'
import { urlJoin } from '../url.js'
import sideReader from './side.js'
import { jsonFetch, pageLoadMake } from './common.js'

const SKIP_LI = ['/c/'],
  PACK_CACHE = new Map(),
  readSide = sideReader(),
  packLoad = (lang_idx) =>
    cachedLoad(PACK_CACHE, urlJoin(DATA_BASE, PACK_LI[lang_idx]), moduleLoad),
  dataFetch = (key, signal) =>
    key ? jsonFetch(urlJoin(DATA_BASE, key), signal) : [RT_NOT_FOUND, null],
  sideLoad = async (lang, side_id, signal) => {
    const lang_idx = LANG_IDX.get(lang),
      [side_hash_li] = await packLoad(lang_idx),
      hash_key = side_hash_li[side_id]
    return hash_key ? readSide(urlJoin(DATA_BASE, hash_key), signal) : null
  },
  pageFetch = async (lang, out, signal) => {
    const lang_idx = LANG_IDX.get(lang),
      route_idx = ROUTE_IDX.get(out)
    if (route_idx === undefined) return [RT_NOT_FOUND, null]
    const [, page_hash_li] = await packLoad(lang_idx)
    return dataFetch(page_hash_li[route_idx], signal)
  },
  pageLoad = pageLoadMake(pageFetch, sideLoad)

// Prod driver tuple: [pageLoad, sideLoad, langReady, onReady, skip_li]
export default [pageLoad, sideLoad, langWait, null, SKIP_LI]
