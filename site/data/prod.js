import { langWait } from '@webc.site/i18n'
import {
  FROM_IDX,
  LANG_HASH_LI,
  LANG_LI,
  LH_PACK,
  PFX_DATA,
  PFX_LI,
  ROUTE_LI
} from '@webc.site/meta'
import { RT_NET_ERR, RT_NOT_FOUND, RT_OK } from '../../ui/router/_.js'
import { P_SIDE, SIDE_NONE, VIEW_404 } from '../proto.js'

const SKIP_LI = ['/c/'],
  ROUTE_MAP = new Map(ROUTE_LI.map((out, idx) => [out, idx])),
  PACK_CACHE = new Map(),
  SIDE_CACHE = new Map(),
  urlOf = (pfx, key) => {
    if (!key) return ''
    if (
      key.startsWith('http://') ||
      key.startsWith('https://') ||
      key.startsWith('/')
    ) {
      return key
    }
    if (!pfx) return key
    return (pfx.endsWith('/') ? pfx : pfx + '/') + key
  },
  packLoad = (lang_idx) => {
    const hit = PACK_CACHE.get(lang_idx)
    if (hit) return hit
    const pair = LANG_HASH_LI[lang_idx] || LANG_HASH_LI[FROM_IDX],
      pack_key = pair?.[LH_PACK] || ''
    if (!pack_key) return Promise.resolve([[], []])
    const url = urlOf(PFX_LI[PFX_DATA], pack_key),
      task = (async () =>
        (await import(/* @vite-ignore */ /* webpackIgnore: true */ url))
          .default)()
    PACK_CACHE.set(lang_idx, task)
    return task
  },
  jsonGet = async (hash_key, signal) => {
    if (!hash_key) return [RT_NOT_FOUND, null]
    const url = urlOf(PFX_LI[PFX_DATA], hash_key),
      res = await globalThis.fetch(url, {
        signal,
        credentials: 'omit'
      })
    if (res.status === 404) return [RT_NOT_FOUND, null]
    if (!res.ok) return [RT_NET_ERR, res.status]
    return [RT_OK, await res.json()]
  },
  sideLoad = async (lang, side_id, signal) => {
    if (!side_id) return null
    const lang_idx = LANG_LI.indexOf(lang),
      eff_idx = lang_idx >= 0 ? lang_idx : FROM_IDX,
      cache_key = eff_idx + ':' + side_id,
      hit = SIDE_CACHE.get(cache_key)
    if (hit) return hit
    const [side_hash_li] = await packLoad(eff_idx),
      hash_key = side_hash_li?.[side_id] || ''
    if (!hash_key) return null
    const task = (async () => {
      const [code, data] = await jsonGet(hash_key, signal)
      if (code !== RT_OK) {
        SIDE_CACHE.delete(cache_key)
        return null
      }
      return data
    })()
    SIDE_CACHE.set(cache_key, task)
    return task
  },
  pageLoad = async (lang, out, signal) => {
    const lang_idx = LANG_LI.indexOf(lang),
      route_idx = ROUTE_MAP.get(out)
    // O(1) zero-network 404 detection against ROUTE_LI
    if (lang_idx < 0 || route_idx === undefined) {
      return [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0]]
    }
    const [side_hash_li, page_hash_li] = await packLoad(lang_idx),
      page_hash = page_hash_li?.[route_idx] || ''
    if (!page_hash) return [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0]]
    const [code, page_li] = await jsonGet(page_hash, signal)
    if (code === RT_NOT_FOUND) return [RT_NOT_FOUND, [VIEW_404, '', '', 0, 0]]
    if (code !== RT_OK || !Array.isArray(page_li)) {
      return [RT_NET_ERR, page_li]
    }
    const side_id = page_li[P_SIDE] || SIDE_NONE,
      side_li =
        side_id && side_hash_li?.[side_id]
          ? await sideLoad(lang, side_id, signal)
          : null
    return [RT_OK, page_li, side_li]
  },
  langReady = (lang) => langWait(lang)

// Prod driver tuple: [pageLoad, sideLoad, langReady, onReady, skip_li]
export default [pageLoad, sideLoad, langReady, null, SKIP_LI]
