import { $hub, $on, $un, $unClear } from '../dom/_.js'
import { DEFAULT_SKIP_LI, linkBind, selfLink } from '../link/_.js'

const PREFETCH_DELAY_MS = 60,
  MAX_CACHE_SIZE = 128,
  hashScroll = (hash = '') => {
    const id = hash.startsWith('#') ? hash.slice(1) : hash
    if (!id) {
      globalThis.scrollTo?.(0, 0)
      return
    }
    let decoded = id
    try {
      decoded = decodeURIComponent(id)
    } catch {}
    const target =
      document.getElementById(decoded) || document.getElementById(id)
    if (target?.scrollIntoView) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  },
  urlPush = (next_url, replace = false) => {
    const loc = globalThis.location
    if (!loc || loc.pathname + loc.search + loc.hash === next_url) return
    if (replace) globalThis.history?.replaceState?.(null, '', next_url)
    else globalThis.history?.pushState?.(null, '', next_url)
  },
  cachePut = (map, key, val, max = MAX_CACHE_SIZE) => {
    if (map.has(key)) map.delete(key)
    map.set(key, val)
    if (map.size > max) map.delete(map.keys().next().value)
  },
  optParse = (opt_li) => {
    // [main, skip_li, cache_on, prefetch_on, onSwap, onDone, onErr, init_unmount, onStart]
    const cfg = [
      'main.SiteMain',
      DEFAULT_SKIP_LI,
      true,
      true,
      null,
      null,
      null,
      null,
      null
    ]
    for (const [k, v] of opt_li) {
      if (k === RT_MAIN) cfg[0] = v
      else if (k === RT_SKIP) cfg[1] = v
      else if (k === RT_CACHE) cfg[2] = v
      else if (k === RT_PREFETCH) cfg[3] = v
      else if (k === RT_ON_SWAP) cfg[4] = v
      else if (k === RT_ON_DONE) cfg[5] = v
      else if (k === RT_ON_ERR) cfg[6] = v
      else if (k === RT_INIT_UN) cfg[7] = v
      else if (k === RT_ON_START) cfg[8] = v
    }
    return cfg
  }

// Config key constants, load result codes, route tuple indices, and return tuple indices
export const RT_MAIN = 1,
  RT_SKIP = 2,
  RT_CACHE = 3,
  RT_PREFETCH = 4,
  RT_ON_SWAP = 5,
  RT_ON_DONE = 6,
  RT_ON_ERR = 7,
  RT_INIT_UN = 8,
  RT_ON_START = 9,
  RT_OK = 0,
  RT_NOT_FOUND = 1,
  RT_NET_ERR = 2,
  R_LANG = 0,
  R_OUT = 1,
  R_HASH = 2,
  R_CANON = 3,
  RT_GO = 0,
  RT_CUR = 1,
  RT_CLEAR = 2,
  RT_UNMOUNT = 3,
  // Initialize JSON-driven client router returning [go, curState, cacheClear, unmount]
  routeInit = (routeParse, pageLoad, viewLoad, viewSwap, opt_li = []) => {
    const [
        main,
        skip_li,
        cache_on,
        prefetch_on,
        onSwap,
        onDone,
        onErr,
        init_un,
        onStart
      ] = optParse(opt_li),
      main_el = typeof main === 'string' ? document.querySelector(main) : main
    if (!main_el) {
      return [
        (to = '/') => globalThis.location?.assign?.(to),
        () => ['/', '/', ''],
        () => {},
        () => {}
      ]
    }

    const page_cache = new Map(),
      scroll_map = new Map(),
      un_page_li = []
    if (typeof init_un === 'function') un_page_li.push(init_un)

    let inflight = null,
      pref_timer = null,
      cur_key =
        (globalThis.location?.pathname || '/') +
        (globalThis.location?.search || ''),
      cur_path = globalThis.location?.pathname || '/',
      cur_hash = globalThis.location?.hash || ''

    const pageCachedLoad = async (lang, out, signal, force = false) => {
        const key = lang + ':' + out
        if (cache_on && !force) {
          const hit = page_cache.get(key)
          if (hit !== undefined) return hit
        }
        const res = await pageLoad(lang, out, signal)
        if (cache_on && res && res[0] === RT_OK) {
          cachePut(page_cache, key, res)
        }
        return res
      },
      visit = async (
        to = '/',
        push = true,
        pop = false,
        hash = '',
        force = false
      ) => {
        const loc = globalThis.location,
          parsed = new URL(to, loc?.href || 'http://127.0.0.1/'),
          route_li = routeParse(parsed.pathname, hash || parsed.hash),
          lang = route_li[R_LANG],
          out = route_li[R_OUT],
          next_hash = route_li[R_HASH] || '',
          canon_path = route_li[R_CANON] || parsed.pathname,
          next_key = canon_path + parsed.search,
          next_url = next_key + next_hash

        if (!force && next_key === cur_key && next_hash) {
          if (push) urlPush(next_url)
          cur_hash = next_hash
          hashScroll(next_hash)
          return
        }

        inflight?.abort()
        const ac = new AbortController(),
          stopLoad = typeof onStart === 'function' ? onStart(next_url) : null
        inflight = ac

        try {
          const res = await pageCachedLoad(lang, out, ac.signal, force)
          if (ac.signal.aborted) return

          const code = res ? res[0] : RT_NET_ERR
          if (code === RT_NET_ERR) {
            if (typeof onErr === 'function') onErr(next_url, res?.[1])
            return
          }

          const is_nf = code === RT_NOT_FOUND,
            page_li = res[1],
            side_li = res[2] ?? null,
            view_mod = await viewLoad(page_li, is_nf, ac.signal)
          if (ac.signal.aborted) return

          if (cur_key) scroll_map.set(cur_key, globalThis.scrollY || 0)
          $unClear(un_page_li)

          if (push) urlPush(next_url, false)
          else if (canon_path !== parsed.pathname) urlPush(next_url, true)

          cur_key = next_key
          cur_path = canon_path
          cur_hash = next_hash

          if (typeof onSwap === 'function') {
            await onSwap(page_li, side_li, route_li, is_nf)
          }

          const next_un = await viewSwap(
            main_el,
            view_mod,
            page_li,
            side_li,
            route_li,
            is_nf
          )
          if (typeof next_un === 'function') un_page_li.push(next_un)

          if (pop) globalThis.scrollTo?.(0, scroll_map.get(next_key) || 0)
          else hashScroll(next_hash)

          onDone?.(next_url, canon_path, next_hash, is_nf)
        } catch (err) {
          if (ac.signal.aborted || err?.name === 'AbortError') return
          if (typeof onErr === 'function') onErr(next_url, err)
        } finally {
          if (typeof stopLoad === 'function') stopLoad()
          if (inflight === ac) inflight = null
        }
      },
      go = (to = '/', force = false) => visit(to, true, false, '', force),
      onPop = () => {
        const loc = globalThis.location,
          next_url =
            (loc?.pathname || '/') + (loc?.search || '') + (loc?.hash || '')
        void visit(next_url, false, true, '', false)
      },
      un_link = linkBind(
        document,
        (url, same_doc, hash) => {
          if (same_doc) {
            urlPush(url)
            cur_hash = hash
            hashScroll(hash)
            return
          }
          void visit(url, true, false, hash, false)
        },
        { skip_li }
      ),
      un_pop = $on(globalThis, 'popstate', onPop),
      un_pref = prefetch_on
        ? $hub(document, 'pointerenter', (e) => {
            if (globalThis.navigator?.connection?.saveData) return
            const link = e.target?.closest?.('a')
            if (!link) return
            const picked = selfLink(link, null, { skip_li })
            if (!picked || picked[1]) return
            clearTimeout(pref_timer)
            pref_timer = setTimeout(() => {
              const loc = globalThis.location,
                parsed = new URL(picked[0], loc?.href || 'http://127.0.0.1/'),
                r = routeParse(parsed.pathname, picked[2])
              void pageCachedLoad(r[R_LANG], r[R_OUT], undefined, false)
            }, PREFETCH_DELAY_MS)
          })
        : () => {},
      cacheClear = () => page_cache.clear(),
      curState = () => [cur_key + cur_hash, cur_path, cur_hash]

    return [
      go,
      curState,
      cacheClear,
      $un([
        () => clearTimeout(pref_timer),
        () => inflight?.abort(),
        un_link,
        un_pop,
        un_pref,
        () => $unClear(un_page_li)
      ])
    ]
  }
