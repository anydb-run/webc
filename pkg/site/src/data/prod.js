import { netError } from '@webc.site/ui/net/_.js'
import shareRequest from '@webc.site/ui/rx/request.js'
import { langWait } from '@webc.site/ui/$i18n/_.js'
import { moduleLoad } from '@webc.site/ui/$i18n/load.js'
import {
  BOOT_LI,
  DATA_BASE,
  LANG_IDX,
  PACK_LI,
  ROUTE_IDX
} from '@webc.site/meta'
import { RT_NOT_FOUND } from '@webc.site/ui/router/_.js'
import { docPathMap, docTitleMap } from '../docPath.js'
import { SIDE_DOC, SIDE_SEARCH } from '../proto.js'
import { urlJoin } from '../url.js'
import cacheNew from './cache.js'
import { pageLoadMake, sideData } from './common.js'
import searchList from './search.js'

const SKIP_LI = ['/c/'],
  PACK_CACHE = /*#__PURE__*/ new Map(),
  assetUrl = urlJoin.bind(null, DATA_BASE),
  packLoad = /*#__PURE__*/ shareRequest(async (lang, signal) => {
    const url = assetUrl(PACK_LI[LANG_IDX.get(lang)])
    let data
    try {
      data = await moduleLoad(url)
    } catch (err) {
      if (!signal.aborted) netError(url, err)
      throw err
    }
    signal.throwIfAborted()
    const [side_li, page_li, title_li] = data,
      [read, snapshot] = cacheNew(lang),
      page_url_li = page_li.map(assetUrl),
      side_url_li = side_li.map((key, id) =>
        id === SIDE_DOC ? '' : assetUrl(key)
      ),
      search = async (signal) => {
        const docs = side_li[SIDE_DOC],
          title_map = docTitleMap(docs),
          path_map = docPathMap(docs),
          item_li = [],
          pages = new Set(),
          live = new Set([...page_url_li, ...side_url_li])
        for (const [out, idx] of ROUTE_IDX) {
          const title = title_li[idx]
          if (title === null) continue
          const url = page_url_li[idx]
          pages.add(url)
          item_li.push([
            out,
            title || title_map.get(out) || out,
            path_map.get(out),
            url
          ])
        }
        const cached = await snapshot(pages, live, signal)
        return searchList(item_li, (url) => cached.get(url), read)
      },
      side = async (id, signal) => {
        if (id === SIDE_DOC) return side_li[id] ?? null
        if (id === SIDE_SEARCH) return search(signal)
        const path = side_url_li[id]
        return path ? sideData(await read(path, signal)) : null
      },
      page = (idx, signal) => {
        const path = page_url_li[idx]
        return path ? read(path, signal) : [RT_NOT_FOUND, null]
      },
      pack = [page, side]
    PACK_CACHE.set(lang, pack)
    return pack
  }),
  sideLoad = async (lang, id, signal) => {
    signal?.throwIfAborted()
    const [, side] = PACK_CACHE.get(lang) ?? (await packLoad(lang, signal))
    return side(id, signal)
  },
  pageFetch = async (lang, _out, signal, idx) => {
    // Join an active search read before the dialog cancels its own signal.
    const [page] = PACK_CACHE.get(lang) ?? (await packLoad(lang, signal))
    return page(idx, signal)
  },
  pageLoad = pageLoadMake(pageFetch, sideLoad, ROUTE_IDX, BOOT_LI)

export default [pageLoad, sideLoad, langWait, null, SKIP_LI]
