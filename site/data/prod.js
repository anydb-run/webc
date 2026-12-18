import { langWait } from '../../ui/$i18n/_.js'
import { cachedLoad, moduleLoad } from '../../ui/$i18n/load.js'
import {
  FROM_IDX,
  LANG_HASH_LI,
  LANG_LI,
  LH_PACK,
  PFX_DATA,
  PFX_LI,
  ROUTE_LI
} from '@webc.site/meta'
import { RT_NOT_FOUND } from '../../ui/router/_.js'
import { urlJoin } from '../../pkg/site/src/url.js'
import { jsonFetch, pageLoadMake, sideData } from './common.js'

const SKIP_LI = ['/c/'],
  ROUTE_MAP = new Map(ROUTE_LI.map((out, idx) => [out, idx])),
  PACK_CACHE = new Map(),
  SIDE_CACHE = new Map(),
  packLoad = (lang_idx) =>
    cachedLoad(
      PACK_CACHE,
      urlJoin(PFX_LI[PFX_DATA], LANG_HASH_LI[lang_idx][LH_PACK]),
      moduleLoad
    ),
  dataFetch = (key, signal) =>
    key
      ? jsonFetch(urlJoin(PFX_LI[PFX_DATA], key), signal)
      : [RT_NOT_FOUND, null],
  sideLoad = async (lang, side_id, signal) => {
    const lang_idx = LANG_LI.indexOf(lang),
      [side_hash_li] = await packLoad(lang_idx >= 0 ? lang_idx : FROM_IDX),
      hash_key = side_hash_li[side_id]
    signal?.throwIfAborted()
    if (!hash_key) return null
    // A pending fetch belongs to one navigation or search dialog.
    const hit = SIDE_CACHE.get(hash_key)
    if (hit) return hit
    const data = sideData(await dataFetch(hash_key, signal))
    signal?.throwIfAborted()
    if (data) SIDE_CACHE.set(hash_key, data)
    return data
  },
  pageFetch = async (lang, out, signal) => {
    const lang_idx = LANG_LI.indexOf(lang),
      route_idx = ROUTE_MAP.get(out)
    if (lang_idx < 0 || route_idx === undefined) return [RT_NOT_FOUND, null]
    const [, page_hash_li] = await packLoad(lang_idx)
    return dataFetch(page_hash_li[route_idx], signal)
  },
  pageLoad = pageLoadMake(pageFetch, sideLoad)

// Prod driver tuple: [pageLoad, sideLoad, langReady, onReady, skip_li]
export default [pageLoad, sideLoad, langWait, null, SKIP_LI]
