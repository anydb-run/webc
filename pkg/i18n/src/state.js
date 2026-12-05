import { BC_NAME, STORAGE_KEY } from './const.js'
import { tplBind } from './tpl.js'

export let LANG = ''
export let LANG_LI = []

const HOOK_SET = new Set(),
  PROD_CACHE = new Map(),
  DEV_CACHE = new Map(),
  DEV_VER_MAP = new Map(),
  DEV_HOOK_MAP = new Map(),
  CFG = {
    lang_map: {},
    from_lang: '',
    base: '/',
    dev_base: '/_i18n/',
    prod_load: null,
    dev_load: null
  }

let channel = null

const channelInit = () => {
    if (channel || typeof globalThis.BroadcastChannel === 'undefined') return
    channel = new globalThis.BroadcastChannel(BC_NAME)
    channel.onmessage = ({ data }) => {
      if (data && data !== LANG) langApply(data, false)
    }
  },
  storeRead = () => {
    if (typeof globalThis.localStorage === 'undefined') return ''
    return globalThis.localStorage.getItem(STORAGE_KEY) || ''
  },
  storeWrite = (code) => {
    if (typeof globalThis.localStorage === 'undefined') return
    globalThis.localStorage.setItem(STORAGE_KEY, code)
  },
  prodUrl = (code) => {
    const target =
      CFG.lang_map[code] ??
      CFG.lang_map[CFG.from_lang] ??
      CFG.lang_map[LANG_LI[0]]
    if (!target) return ''
    if (
      target.startsWith('http://') ||
      target.startsWith('https://') ||
      target.startsWith('/')
    ) {
      return target
    }
    return CFG.base + target
  },
  prodFetch = async (code) => {
    const cached = PROD_CACHE.get(code)
    if (cached) return cached
    const task = (async () => {
      if (CFG.prod_load) {
        const res = await CFG.prod_load(code, CFG.lang_map[code])
        return Array.isArray(res) ? res.map(tplBind) : []
      }
      const url = prodUrl(code)
      if (!url) return []
      const mod = await import(/* @vite-ignore */ /* webpackIgnore: true */ url)
      return (mod.default ?? mod).map(tplBind)
    })()
    PROD_CACHE.set(code, task)
    return task
  },
  devUrlOf = (comp_key, code) => {
    const ver = DEV_VER_MAP.get(comp_key) ?? 0
    return (
      CFG.dev_base +
      comp_key +
      '/' +
      code +
      '.js' +
      (ver > 0 ? '?v=' + ver : '')
    )
  },
  devFetch = async (comp_key, code) => {
    const cache_key = comp_key + ':' + code,
      cached = DEV_CACHE.get(cache_key)
    if (cached) return cached
    const task = (async () => {
      if (CFG.dev_load) {
        const res = await CFG.dev_load(comp_key, code)
        return tplBind(res)
      }
      const url = devUrlOf(comp_key, code),
        mod = await import(/* @vite-ignore */ /* webpackIgnore: true */ url)
      return tplBind(mod.default ?? mod)
    })()
    DEV_CACHE.set(cache_key, task)
    return task
  },
  langApply = (code, broadcast) => {
    LANG = code
    storeWrite(code)
    if (broadcast && channel) channel.postMessage(code)
    HOOK_SET.forEach((fn) => fn(code))
  }

export const langConf = ({
    lang_li,
    lang,
    from_lang,
    lang_map,
    base,
    dev_base,
    prod_load,
    dev_load
  }) => {
    if (lang_li) LANG_LI = lang_li
    if (from_lang) CFG.from_lang = from_lang
    else if (lang && !CFG.from_lang) CFG.from_lang = lang
    if (lang_map) CFG.lang_map = lang_map
    if (base !== undefined) CFG.base = base
    if (dev_base !== undefined) CFG.dev_base = dev_base
    if (prod_load !== undefined) CFG.prod_load = prod_load
    if (dev_load !== undefined) CFG.dev_load = dev_load
    channelInit()
    const initial = (lang ?? storeRead()) || LANG_LI[0] || 'zh'
    if (initial && initial !== LANG) langApply(initial, false)
  },
  langSet = (code) => {
    if (!code || code === LANG) return
    langApply(code, true)
  },
  onLang = (fn) => {
    HOOK_SET.add(fn)
    if (LANG) fn(LANG)
    return () => HOOK_SET.delete(fn)
  },
  // Production runtime binding emitted by @webc.site/compile
  i18nReg = (comp_id, apply) => {
    let active = true,
      seq = 0
    const refresh = async (code) => {
      const my_seq = ++seq,
        bundle_li = await prodFetch(code)
      if (!active || my_seq !== seq) return
      apply(bundle_li[comp_id] ?? [])
    }
    const un = onLang(refresh)
    return () => {
      active = false
      un()
    }
  },
  // Development runtime binding emitted by @webc.site/compile
  i18nDev = (comp_key, apply) => {
    let active = true,
      seq = 0
    const refresh = async (code) => {
      const my_seq = ++seq,
        dict = await devFetch(comp_key, code)
      if (!active || my_seq !== seq) return
      apply(dict)
    }
    let set = DEV_HOOK_MAP.get(comp_key)
    if (!set) {
      set = new Set()
      DEV_HOOK_MAP.set(comp_key, set)
    }
    const rerun = () => refresh(LANG || 'zh')
    set.add(rerun)
    const un = onLang(refresh)
    return () => {
      active = false
      un()
      set.delete(rerun)
    }
  },
  // Invalidate dev cache for a component and refresh active mounts on HMR
  devUrl = devUrlOf,
  i18nDevDrop = (comp_key) => {
    const prefix = comp_key + ':'
    DEV_VER_MAP.set(comp_key, (DEV_VER_MAP.get(comp_key) ?? 0) + 1)
    for (const key of DEV_CACHE.keys()) {
      if (key.startsWith(prefix)) DEV_CACHE.delete(key)
    }
    DEV_HOOK_MAP.get(comp_key)?.forEach((rerun) => rerun())
  },
  // Push preloaded language data (used by Lynx MTS after BTS fetch)
  i18nApply = (code, bundle_li) => {
    const bound = bundle_li.map(tplBind)
    PROD_CACHE.set(code, Promise.resolve(bound))
    langApply(code, false)
  },
  // Reset runtime state for isolated unit tests
  i18nReset = () => {
    LANG = ''
    LANG_LI = []
    HOOK_SET.clear()
    PROD_CACHE.clear()
    DEV_CACHE.clear()
    DEV_VER_MAP.clear()
    DEV_HOOK_MAP.clear()
    CFG.lang_map = {}
    CFG.from_lang = ''
    CFG.base = '/'
    CFG.dev_base = '/_i18n/'
    CFG.prod_load = null
    CFG.dev_load = null
  },
  // Compile-time marker; transformed by @webc.site/compile
  $i18n = () => {
    throw new Error('$i18n must be compiled by @webc.site/compile')
  }
