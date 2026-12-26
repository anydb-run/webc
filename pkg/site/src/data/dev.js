import {
  DEV_I18N_PREFIX,
  devWait,
  devWatch,
  i18nDevDrop
} from '@webc.site/ui/$i18n/dev.js'
import { jsonFetch, pageLoadMake, sideData } from './common.js'

const DEV_DATA_PFX = '/_d/',
  SITE_RELOAD_PATH = '/_site_reload',
  SKIP_LI = [
    DEV_DATA_PFX,
    DEV_I18N_PREFIX,
    SITE_RELOAD_PATH,
    '/static/',
    '/c/',
    '/font/'
  ],
  sideLoad = async (lang, side_id, signal) => {
    const url = DEV_DATA_PFX + encodeURIComponent(lang) + '/_' + side_id
    return sideData(await jsonFetch(url, signal))
  },
  pageLoad = pageLoadMake(
    (lang, out, signal) =>
      jsonFetch(DEV_DATA_PFX + encodeURIComponent(lang) + '/' + out, signal),
    sideLoad
  ),
  langReady = devWait.bind(null, 'site'),
  onReady = (reloadFn) =>
    devWatch(SITE_RELOAD_PATH, (data) => {
      if (data === 'assets') location.reload()
      else if (data === 'reload') reloadFn()
      else if (data.startsWith('i18n:')) i18nDevDrop(data.slice(5))
    })

// Dev driver tuple: [pageLoad, sideLoad, langReady, onReady, skip_li]
export default [pageLoad, sideLoad, langReady, onReady, SKIP_LI]
