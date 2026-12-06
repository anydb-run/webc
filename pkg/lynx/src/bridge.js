import {
  MSG_I18N_DATA,
  MSG_I18N_DEV_DATA,
  MSG_I18N_DEV_LOAD,
  MSG_I18N_LOAD
} from './const.js'
import { flushNow } from './page.js'

const flushSoon = async () => {
  await Promise.resolve()
  flushNow()
}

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
  },
  // Create dev_load fetcher on MTS that requests per-component JSON dicts from BTS
  mtsDevLoad = (sendMessage, onMessage) => {
    let seq = 0
    const pending = new Map()
    onMessage(MSG_I18N_DEV_DATA, ({ id, dict }) => {
      const resolve = pending.get(id)
      if (!resolve) return
      pending.delete(id)
      resolve(dict ?? [])
      void flushSoon()
    })
    return (comp_key, lang) =>
      new Promise((resolve) => {
        const id = ++seq
        pending.set(id, resolve)
        sendMessage(MSG_I18N_DEV_LOAD, { id, comp_key, lang })
      })
  },
  // Install BTS handler to fetch compiled dev i18n JSON from the dev server
  btsDevI18nBind = (page, dev_origin, fetchFn = globalThis.fetch) =>
    page.onMessage(MSG_I18N_DEV_LOAD, async ({ id, comp_key, lang }) => {
      const url =
          dev_origin + '/_i18n/' + comp_key + '/' + lang + '.js?target=lynx',
        res = await fetchFn(url),
        dict = res.ok ? await res.json() : []
      page.sendMessage(MSG_I18N_DEV_DATA, { id, dict })
    })
