import { MSG_I18N_DATA, MSG_I18N_LOAD } from './const.js'
import { flushNow } from './page.js'

// Install MTS listener to receive preloaded language packs from BTS and flush UI
export const mtsI18nBind = (onMessage, i18nApply) =>
    onMessage(MSG_I18N_DATA, ({ lang, bundle_li }) => {
      i18nApply(lang, bundle_li)
      flushNow()
    }),
  // Install BTS fetcher to load remote JSON language packs on demand and push to MTS
  btsI18nBind = (page, lang_map, fetchFn = globalThis.fetch) => {
    const cache = new Map()
    return page.onMessage(MSG_I18N_LOAD, async ({ lang }) => {
      const url = lang_map[lang]
      if (!url) return
      let bundle_li = cache.get(lang)
      if (!bundle_li) {
        const res = await fetchFn(url)
        bundle_li = await res.json()
        cache.set(lang, bundle_li)
      }
      page.sendMessage(MSG_I18N_DATA, { lang, bundle_li })
    })
  }
