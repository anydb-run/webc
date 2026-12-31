import { viewBind } from './ready.js'
import cachedLoad from '../rx/cache.js'
import { bc, setter } from '../rx/_.js'
import listen from '../rx/listen.js'
import { storeRead, storeWrite } from '../store/_.js'
import { BC_NAME, STORAGE_KEY } from './const.js'
import { langMatch, langPick } from './match.js'
import { langBind, moduleLoad, packUrl, unbindAll } from './load.js'

const COMP_CACHE = /*#__PURE__*/ new Map(),
  PROD_CACHE = /*#__PURE__*/ new Map(),
  langApply = (code) => {
    if (code === LANG) return
    LANG = code
    storeWrite(STORAGE_KEY, code)
    emit?.(code)
  },
  channelInit = () => {
    if (post) return
    const [send, on, close] = bc(BC_NAME)
    post = send
    channelClose = close
    on(langApply)
  },
  compLoad = (source, lang_li, pathOf) => {
    if (!LANG) init(lang_li, source)
    return (code) => {
      const url = pathOf(langMatch(code, lang_li, source))
      return cachedLoad(COMP_CACHE, url, moduleLoad)
    }
  }

export let LANG = '',
  LANG_LI = []

let from_lang, post, channelClose, prodLoad, subscribe, emit

export const init = /*#__PURE__*/ setter((lang_li, source, initial) => {
    if (lang_li) {
      LANG_LI = lang_li
      from_lang = source
      channelInit()
      langApply(initial ?? langDetect(lang_li, source))
      return
    }
    unbindAll()
    channelClose()
    post = channelClose = prodLoad = from_lang = undefined
    LANG = ''
    LANG_LI = []
    COMP_CACHE.clear()
    PROD_CACHE.clear()
    subscribe = emit = undefined
  }),
  setLang = (code) => {
    if (code === LANG) return
    channelInit()
    post(code)
    langApply(code)
  },
  onLang = (fn) => {
    if (!subscribe) [subscribe, emit] = listen()
    const off = subscribe(fn)
    if (LANG) fn(LANG)
    return off
  },
  langDetect = (lang_li, source, candidate = '') => {
    const chosen =
      langPick(candidate, lang_li) || langPick(storeRead(STORAGE_KEY), lang_li)
    if (chosen) return chosen
    if (typeof navigator !== 'undefined' && navigator.languages) {
      for (const code of navigator.languages) {
        const match = langPick(code, lang_li)
        if (match) return match
      }
    }
    return langMatch('', lang_li, source)
  },
  setPacks = (prefix, hash_li) =>
    setProdLoad((code) =>
      moduleLoad(packUrl(prefix, hash_li[LANG_LI.indexOf(code)]))
    ),
  setProdLoad = (load) => {
    prodLoad = load
    PROD_CACHE.clear()
  },
  langWait = (code) =>
    cachedLoad(PROD_CACHE, langMatch(code, LANG_LI, from_lang), prodLoad),
  i18nReg = (comp_id, apply) =>
    viewBind(onLang, langWait, (bundle_li) => apply(bundle_li[comp_id])),
  i18nComp = (meta_url, source, lang_li, base_rel, apply) =>
    langBind(
      onLang,
      compLoad(
        source,
        lang_li,
        (code) => new URL(base_rel + code + '.js', meta_url).href
      ),
      apply
    ),
  i18nDemo = (source, lang_li, prefix, hash_li, apply) =>
    viewBind(
      onLang,
      compLoad(source, lang_li, (code) =>
        packUrl(prefix, hash_li[lang_li.indexOf(code)])
      ),
      apply
    ),
  // Compile-time marker; transformed by @webc.site/compile.
  $i18n = () => {
    throw new Error('$i18n must be compiled by @webc.site/compile')
  }
