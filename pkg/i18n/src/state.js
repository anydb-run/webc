import { BC_NAME, STORAGE_KEY } from './const.js'

export let LANG = '',
  LANG_LI = []

const BUS_KEY = Symbol.for('webc:i18n'),
  BUS = (globalThis[BUS_KEY] ??= {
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
    lang_hash_li: null,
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
  langPick = (code, lang_li) => {
    if (!code || !lang_li?.length) return ''
    if (lang_li.includes(code)) return code
    const low = code.toLowerCase(),
      ci = lang_li.find((l) => l.toLowerCase() === low)
    if (ci) return ci
    const base_tag = low.split('-')[0]
    return lang_li.find((l) => l.toLowerCase().split('-')[0] === base_tag) || ''
  },
  langMatch = (code, lang_li, from_lang) => {
    if (!lang_li?.length) return from_lang
    return (
      langPick(code, lang_li) ||
      (lang_li.includes(from_lang) ? from_lang : lang_li[0])
    )
  },
  langGuess = (lang_li, fallback = 'zh', cand = '') => {
    let hit = langPick(cand, lang_li)
    if (hit) return hit
    hit = langPick(storeGet(STORAGE_KEY), lang_li)
    if (hit) return hit
    for (const c of globalThis.navigator?.languages || [
      globalThis.navigator?.language || ''
    ]) {
      hit = langPick(c, lang_li)
      if (hit) return hit
    }
    return langMatch('', lang_li, fallback)
  },
  channelInit = () => {
    if (BUS.channel || !globalThis.BroadcastChannel) return
    BUS.channel = new globalThis.BroadcastChannel(BC_NAME)
    BUS.channel.onmessage = ({ data }) => {
      if (data && data !== BUS.lang) langApply(data, false)
    }
  },
  prodTarget = (code) => {
    if (CFG.lang_hash_li?.constructor === Array) {
      const idx = BUS.lang_li.indexOf(code)
      if (idx >= 0 && CFG.lang_hash_li[idx]) return CFG.lang_hash_li[idx]
      const fb_idx = BUS.lang_li.indexOf(CFG.from_lang)
      if (fb_idx >= 0 && CFG.lang_hash_li[fb_idx]) {
        return CFG.lang_hash_li[fb_idx]
      }
      return CFG.lang_hash_li[0] || ''
    }
    return (
      CFG.lang_map[code] ??
      CFG.lang_map[CFG.from_lang] ??
      CFG.lang_map[LANG_LI[0]] ??
      ''
    )
  },
  prodUrl = (code) => {
    const target = prodTarget(code)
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
        return CFG.prod_load(code, prodTarget(code))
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
      if (CFG.dev_load) return CFG.dev_load(comp_key, code)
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
    if (broadcast) BUS.channel?.postMessage(code)
    BUS.hook_set.forEach((fn) => fn(code))
  },
  // Race-guarded reactive binding shared across prod, standalone comp, and dev loaders
  langBind = (load, apply) => {
    let active = true,
      seq = 0
    const refresh = async (code) => {
        const my_seq = ++seq,
          data = await load(code)
        if (!active || my_seq !== seq) return
        apply(data)
      },
      un = onLang(refresh)
    return [
      refresh,
      () => {
        active = false
        un()
      }
    ]
  }

export const langConf = ({
    lang_li,
    lang,
    from_lang,
    lang_map,
    lang_hash_li,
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
    if (lang_hash_li !== undefined) CFG.lang_hash_li = lang_hash_li
    if (base !== undefined) CFG.base = base
    if (dev_base !== undefined) CFG.dev_base = dev_base
    if (prod_load !== undefined) CFG.prod_load = prod_load
    if (dev_load !== undefined) CFG.dev_load = dev_load
    channelInit()
    const initial =
      (lang ?? storeGet(STORAGE_KEY)) || CFG.from_lang || BUS.lang_li[0] || 'zh'
    if (initial && initial !== BUS.lang) langApply(initial, false)
  },
  // Preload and await language bundle (prod bundle or optional dev component bundle)
  langWait = async (code, dev_comp_key = '') => {
    const target = code || BUS.lang || CFG.from_lang || BUS.lang_li[0] || 'zh'
    if (
      CFG.lang_hash_li?.constructor === Array ||
      Object.keys(CFG.lang_map).length > 0 ||
      CFG.prod_load
    ) {
      return prodFetch(target)
    }
    if (dev_comp_key) return devFetch(dev_comp_key, target)
    return null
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
  i18nReg = (comp_id, apply) =>
    langBind(prodFetch, (bundle_li) => apply(bundle_li[comp_id] ?? []))[1],
  // Standalone ESM component runtime binding emitted by @webc.site/compile
  i18nComp = (meta_url, from_lang, lang_li, base_rel, apply) => {
    channelInit()
    if (!BUS.lang) {
      langApply(langGuess(lang_li, from_lang), false)
    }
    return langBind(
      (code) => {
        const target = langMatch(code, lang_li, from_lang)
        if (base_rel?.constructor === Array) {
          const [pfx, hash_li] = base_rel,
            idx = lang_li.indexOf(target),
            key = hash_li[idx >= 0 ? idx : 0] || ''
          if (!key) return []
          const url =
            key.startsWith('http://') ||
            key.startsWith('https://') ||
            key.startsWith('/')
              ? key
              : pfx + key
          return compFetch(url)
        }
        const path = base_rel + target + '.js',
          url = base_rel.startsWith('/') ? path : new URL(path, meta_url).href
        return compFetch(url)
      },
      (dict) => apply(dict ?? [])
    )[1]
  },
  // Development runtime binding emitted by @webc.site/compile
  i18nDev = (comp_key, apply) => {
    const [refresh, unbind] = langBind(
      (code) => devFetch(comp_key, code),
      apply
    )
    let set = DEV_HOOK_MAP.get(comp_key)
    if (!set) {
      set = new Set()
      DEV_HOOK_MAP.set(comp_key, set)
    }
    const rerun = () => refresh(BUS.lang || 'zh')
    set.add(rerun)
    return () => {
      unbind()
      set.delete(rerun)
    }
  },
  // Detect preferred language from optional path candidate, storage, or browser preferences
  langDetect = langGuess,
  // Build dev-mode per-component bundle URL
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
    CFG.lang_hash_li = null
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
