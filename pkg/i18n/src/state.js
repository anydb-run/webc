import { BC_NAME, STORAGE_KEY } from './const.js'
import { tplBind } from './tpl.js'

export let LANG = ''
export let LANG_LI = []

const BUS_KEY = Symbol.for('webc:i18n'),
  BUS =
    globalThis[BUS_KEY] ??
    (globalThis[BUS_KEY] = {
      lang: '',
      lang_li: [],
      hook_set: new Set(),
      sync_set: new Set(),
      comp_cache: new Map(),
      channel: null
    }),
  PROD_CACHE = new Map(),
  DEV_CACHE = new Map(),
  DEV_VER_MAP = new Map(),
  DEV_HOOK_MAP = new Map(),
  storeGet = (key) => {
    try {
      return globalThis.localStorage?.getItem(key) || ''
    } catch {
      return ''
    }
  },
  storeSet = (key, val) => {
    try {
      globalThis.localStorage?.setItem(key, val)
    } catch {}
  },
  CFG = {
    lang_map: {},
    from_lang: '',
    base: '/',
    dev_base: '/_i18n/',
    prod_load: null,
    dev_load: null
  }

BUS.sync_set.add(() => {
  LANG = BUS.lang
  LANG_LI = BUS.lang_li
})
if (BUS.lang) LANG = BUS.lang
if (BUS.lang_li.length > 0) LANG_LI = BUS.lang_li

const syncExport = () => BUS.sync_set.forEach((fn) => fn()),
  langMatch = (code, lang_li, from_lang) => {
    if (!lang_li || lang_li.length === 0) return from_lang
    if (code) {
      if (lang_li.includes(code)) return code
      const low = code.toLowerCase(),
        ci = lang_li.find((l) => l.toLowerCase() === low)
      if (ci) return ci
      const base_tag = low.split('-')[0],
        base_hit = lang_li.find(
          (l) => l.toLowerCase().split('-')[0] === base_tag
        )
      if (base_hit) return base_hit
    }
    return lang_li.includes(from_lang) ? from_lang : lang_li[0]
  },
  channelInit = () => {
    if (BUS.channel || !globalThis.BroadcastChannel) return
    BUS.channel = new globalThis.BroadcastChannel(BC_NAME)
    BUS.channel.onmessage = ({ data }) => {
      if (data && data !== BUS.lang) langApply(data, false)
    }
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
        return res.map(tplBind)
      }
      const url = prodUrl(code)
      if (!url) return []
      // Web ESM language packs already compile templates into strings & arrow functions
      return (await import(/* @vite-ignore */ /* webpackIgnore: true */ url))
        .default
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
      if (CFG.dev_load) return tplBind(await CFG.dev_load(comp_key, code))
      return (
        await import(
          /* @vite-ignore */ /* webpackIgnore: true */ devUrlOf(comp_key, code)
        )
      ).default
    })()
    DEV_CACHE.set(cache_key, task)
    return task
  },
  compFetch = (url) => {
    const cached = BUS.comp_cache.get(url)
    if (cached) return cached
    const task = (async () =>
      (await import(/* @vite-ignore */ /* webpackIgnore: true */ url))
        .default)()
    BUS.comp_cache.set(url, task)
    return task
  },
  langApply = (code, broadcast) => {
    BUS.lang = code
    syncExport()
    storeSet(STORAGE_KEY, code)
    if (broadcast && BUS.channel) BUS.channel.postMessage(code)
    BUS.hook_set.forEach((fn) => fn(code))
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
    if (lang_li) {
      BUS.lang_li = lang_li
      syncExport()
    }
    if (from_lang) CFG.from_lang = from_lang
    else if (lang && !CFG.from_lang) CFG.from_lang = lang
    if (lang_map) CFG.lang_map = lang_map
    if (base !== undefined) CFG.base = base
    if (dev_base !== undefined) CFG.dev_base = dev_base
    if (prod_load !== undefined) CFG.prod_load = prod_load
    if (dev_load !== undefined) CFG.dev_load = dev_load
    channelInit()
    const initial = (lang ?? storeGet(STORAGE_KEY)) || BUS.lang_li[0] || 'zh'
    if (initial && initial !== BUS.lang) langApply(initial, false)
  },
  langSet = (code) => {
    if (!code || code === BUS.lang) return
    langApply(code, true)
  },
  onLang = (fn) => {
    BUS.hook_set.add(fn)
    if (BUS.lang) fn(BUS.lang)
    return () => BUS.hook_set.delete(fn)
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
  // Standalone ESM component runtime binding emitted by @webc.site/compile
  i18nComp = (meta_url, from_lang, lang_li, base_rel, apply) => {
    channelInit()
    if (!BUS.lang) {
      const initial = langMatch(
        storeGet(STORAGE_KEY) || globalThis.navigator?.language || '',
        lang_li,
        from_lang
      )
      langApply(initial, false)
    }
    let active = true,
      seq = 0
    const refresh = async (code) => {
      const my_seq = ++seq,
        target = langMatch(code, lang_li, from_lang),
        url = new URL(base_rel + target + '.js', meta_url).href,
        dict = await compFetch(url)
      if (!active || my_seq !== seq) return
      apply(dict ?? [])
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
    const rerun = () => refresh(BUS.lang || 'zh')
    set.add(rerun)
    const un = onLang(refresh)
    return () => {
      active = false
      un()
      set.delete(rerun)
    }
  },
  devUrl = devUrlOf,
  // Invalidate dev cache for a component and refresh active mounts on HMR
  i18nDevDrop = (comp_key) => {
    const prefix = comp_key + ':'
    DEV_VER_MAP.set(comp_key, (DEV_VER_MAP.get(comp_key) ?? 0) + 1)
    for (const key of DEV_CACHE.keys()) {
      if (key.startsWith(prefix)) DEV_CACHE.delete(key)
    }
    DEV_HOOK_MAP.get(comp_key)?.forEach((rerun) => rerun())
  },
  // Push preloaded Lynx JSON language data from BTS to MTS
  i18nApply = (code, bundle_li) => {
    PROD_CACHE.set(code, Promise.resolve(bundle_li.map(tplBind)))
    langApply(code, false)
  },
  // Reset runtime state for isolated unit tests
  i18nReset = () => {
    BUS.channel?.close?.()
    BUS.channel = null
    BUS.lang = ''
    BUS.lang_li = []
    syncExport()
    BUS.hook_set.clear()
    BUS.comp_cache.clear()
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
