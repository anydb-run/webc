import { $hub, $on, $un, $unClear, $unPush } from '../dom/_.js'
import { anchorScroll, anchorTarget } from '../dom/anchor.js'
import { optionsNew } from '../rx/_.js'
import { linkBind, selfLink } from '../link/_.js'

const PREFETCH_DELAY_MS = 60,
  MAX_CACHE_SIZE = 128,
  scrollRestore = (top) => globalThis.scrollTo({ top, behavior: 'instant' }),
  hashScroll = (hash = '') => {
    const id = hash.startsWith('#') ? hash.slice(1) : hash
    if (!id) return scrollRestore(0)
    anchorScroll(anchorTarget(id))
  },
  urlPush = (next_url, replace = false) => {
    const loc = globalThis.location,
      current = next_url.startsWith('#')
        ? loc.hash
        : loc.pathname + loc.search + loc.hash
    if (current === next_url) return
    if (replace) globalThis.history.replaceState(null, '', next_url)
    else globalThis.history.pushState(null, '', next_url)
  },
  cachePut = (map, key, val) => {
    map.delete(key)
    map.set(key, val)
    if (map.size > MAX_CACHE_SIZE) map.delete(map.keys().next().value)
  }

// Load result codes, route tuple indices, and return tuple indices
export const RT_OK = 0,
  RT_NOT_FOUND = 1,
  RT_NET_ERR = 2,
  R_LANG = 0,
  R_OUT = 1,
  R_HASH = 2,
  R_CANON = 3

const mount = (
  main_el,
  routeParse,
  pageLoad,
  viewLoad,
  viewSwap,
  {
    skip_li,
    keep_scroll_li = [],
    hash_route = false,
    cache = true,
    prefetch = true,
    onSwap,
    onDone,
    onError,
    initUn,
    onStart
  }
) => {
  const scroll_map = new Map(),
    restoration = history.scrollRestoration,
    un_page_li = []
  history.scrollRestoration = 'manual'
  $unPush(un_page_li, initUn)

  let page_cache = new Map(),
    inflight,
    pref,
    pref_timer = null,
    cur_key = globalThis.location.pathname + globalThis.location.search,
    cur_path = globalThis.location.pathname,
    cur_hash = globalThis.location.hash

  const routePush = (url, replace) =>
      urlPush(hash_route ? '#' + url : url, replace),
    fragmentVisit = (hash, push) => {
      if (inflight && inflight.path !== cur_key) inflight.ac.abort()
      if (push) routePush(cur_key + hash)
      cur_hash = hash
      hashScroll(hash)
    },
    pageRead = async (key, lang, out, signal) => {
      const target = page_cache,
        res = await pageLoad(lang, out, signal)
      if (cache && res[0] === RT_OK && !signal.aborted)
        cachePut(target, key, res)
      return res
    },
    // A navigation can take ownership of a matching prefetch.
    prefTake = (key) => {
      clearTimeout(pref_timer)
      const pending = pref
      pref = undefined
      if (!pending) return
      if (pending.key === key) return pending
      pending.ac.abort()
    },
    warm = async (url) => {
      let request
      try {
        const parsed = new URL(url, location.href),
          [lang, out] = routeParse(parsed.pathname, parsed.hash),
          key = lang + ':' + out
        if (page_cache.has(key) || key === pref?.key || key === inflight?.key)
          return
        prefTake()
        const ac = new AbortController(),
          task = pageRead(key, lang, out, ac.signal)
        request = pref = { key, ac, task }
        await task
      } catch {
        // A speculative failure must not interrupt the current page.
      } finally {
        if (pref === request) pref = undefined
      }
    },
    visit = async (to = '/', force = false, pop = false) => {
      const loc = globalThis.location,
        parsed = new URL(to, loc.href),
        route_li = routeParse(parsed.pathname, parsed.hash),
        [lang, out, next_hash = '', canon_path = parsed.pathname] = route_li,
        next_key = canon_path + parsed.search,
        next_url = next_key + next_hash

      if (!force && next_key === cur_key && next_hash)
        return fragmentVisit(next_hash, !pop)

      inflight?.ac.abort()
      const key = lang + ':' + out,
        pending = prefTake(force ? undefined : key),
        ac = pending?.ac ?? new AbortController(),
        stopLoad = onStart?.(next_url)
      inflight = { key, ac, path: next_key }

      try {
        const hit = force ? undefined : page_cache.get(key),
          task = hit ?? pending?.task ?? pageRead(key, lang, out, ac.signal),
          [code, page_li, side_li = null] = await task
        if (ac.signal.aborted) return
        if (code === RT_NET_ERR) {
          onError?.(next_url, page_li)
          return
        }

        const is_nf = code === RT_NOT_FOUND,
          view_mod = await viewLoad(page_li, is_nf, ac.signal)
        if (ac.signal.aborted) return

        cachePut(scroll_map, cur_key, globalThis.scrollY)
        $unClear(un_page_li)

        if (!pop) routePush(next_url, hash_route && !loc.hash)
        else if (canon_path !== parsed.pathname) routePush(next_url, true)

        cur_key = next_key
        cur_path = canon_path
        cur_hash = next_hash

        await onSwap?.(page_li, side_li, route_li, is_nf, ac.signal)
        if (ac.signal.aborted) return

        const next_un = await viewSwap(
          main_el,
          view_mod,
          page_li,
          side_li,
          route_li,
          is_nf
        )
        if (ac.signal.aborted) {
          next_un?.()
          return
        }
        $unPush(un_page_li, next_un)

        // A new fragment wins over a saved list position. History replays the exact offset.
        const restore = pop || (!cur_hash && keep_scroll_li.includes(out))
        if (restore && scroll_map.has(next_key))
          scrollRestore(scroll_map.get(next_key))
        else hashScroll(cur_hash)

        onDone?.(cur_key + cur_hash, canon_path, cur_hash, is_nf)
      } catch (err) {
        if (ac.signal.aborted || err?.name === 'AbortError') return
        onError?.(next_url, err)
      } finally {
        stopLoad?.()
        if (inflight?.ac === ac) inflight = undefined
      }
    },
    onPop = () => {
      const loc = globalThis.location,
        next_url = hash_route
          ? loc.hash.slice(1) || '/'
          : loc.pathname + loc.search + loc.hash
      void visit(next_url, false, true)
    },
    un_link = linkBind(
      document,
      (url, same_doc, hash) => {
        if (same_doc) return fragmentVisit(hash, true)
        void visit(url)
      },
      skip_li,
      hash_route
    ),
    un_pop = $on(globalThis, 'popstate', onPop),
    un_pref =
      prefetch && cache
        ? $hub(document, 'pointerover', (e) => {
            if (
              e.target === document ||
              e.pointerType === 'touch' ||
              globalThis.navigator.connection?.saveData
            )
              return
            const link = e.target.closest('a')
            if (!link || link.contains(e.relatedTarget)) return
            const picked = selfLink(link, null, skip_li, hash_route)
            if (!picked || picked[1]) return
            clearTimeout(pref_timer)
            pref_timer = setTimeout(warm, PREFETCH_DELAY_MS, picked[0])
          })
        : () => {},
    cacheClear = () => {
      prefTake()
      page_cache = new Map()
    },
    curState = () => [cur_key + cur_hash, cur_path, cur_hash]

  return [
    (to, force) => visit(to, force),
    curState,
    cacheClear,
    $un([
      () => {
        history.scrollRestoration = restoration
      },
      prefTake,
      () => inflight?.ac.abort(),
      un_link,
      un_pop,
      un_pref,
      () => $unClear(un_page_li)
    ])
  ]
}

export const init = (routeParse, pageLoad, viewLoad, viewSwap) => {
  const router = optionsNew((update) => ({
    setSkip: (skip_li) => update({ skip_li }),
    setKeepScroll: (keep_scroll_li) => update({ keep_scroll_li }),
    setHashRoute: (hash_route) => update({ hash_route }),
    setCache: (cache) => update({ cache }),
    setPrefetch: (prefetch) => update({ prefetch }),
    setOnStart: (onStart) => update({ onStart }),
    setOnSwap: (onSwap) => update({ onSwap }),
    setOnDone: (onDone) => update({ onDone }),
    setOnError: (onError) => update({ onError }),
    setInitialCleanup: (initUn) => update({ initUn }),
    mount: (main) =>
      mount(main, routeParse, pageLoad, viewLoad, viewSwap, router)
  }))
  return router
}
