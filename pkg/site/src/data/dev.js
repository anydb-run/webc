import { BOOT_LI, ROUTE_IDX } from '@webc.site/meta'
import {
  DEV_I18N_PREFIX,
  devWait,
  devWatch,
  i18nDevDrop
} from '@webc.site/ui/$i18n/dev.js'
import { SIDE_SEARCH } from '../proto.js'
import { RT_OK, RT_NOT_FOUND } from '@webc.site/ui/router/_.js'
import searchList from './search.js'
import sideReader from './side.js'
import { DEV_DATA_PREFIX, SITE_RELOAD_PATH } from '../const.js'
import { pageLoadMake } from './common.js'

let [readJson, peek] = sideReader(),
  generation = new AbortController()
const SKIP_LI = [
    DEV_DATA_PREFIX,
    DEV_I18N_PREFIX,
    SITE_RELOAD_PATH,
    '/static/',
    '/c/',
    '/font/'
  ],
  urlOf = (lang, path) =>
    DEV_DATA_PREFIX + encodeURIComponent(lang) + '/' + path,
  read = async (lang, path, signal) => {
    const page = await readJson(urlOf(lang, path), signal)
    return page ? [RT_OK, page] : [RT_NOT_FOUND, null]
  },
  sideLoad = async (lang, id, signal) => {
    const current = generation.signal,
      data = await readJson(urlOf(lang, '_' + id), signal)
    if (id !== SIDE_SEARCH) return data
    const [local_li, pending_li] = searchList(
      data,
      (out) => peek(urlOf(lang, out)),
      read.bind(null, lang)
    )
    return [local_li, pending_li, current]
  },
  pageLoad = pageLoadMake(read, sideLoad, ROUTE_IDX, BOOT_LI),
  langReady = devWait.bind(null, 'site'),
  onReady = (reloadFn) =>
    devWatch(SITE_RELOAD_PATH, (data) => {
      if (data === 'assets') location.reload()
      else if (data === 'reload') {
        // Old requests finish in their own cache and cannot populate the next one.
        const previous = generation
        generation = new AbortController()
        ;[readJson, peek] = sideReader()
        previous.abort()
        reloadFn()
      } else if (data.startsWith('i18n:')) i18nDevDrop(data.slice(5))
    })

// Dev driver tuple: [pageLoad, sideLoad, langReady, onReady, skip_li]
export default [pageLoad, sideLoad, langReady, onReady, SKIP_LI]
