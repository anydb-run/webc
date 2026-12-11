import { $new, $on, $un, $unClear } from '../dom/_.js'
import { DEFAULT_SKIP_LI, linkBind } from '../link/_.js'

const BUS_KEY = Symbol.for('webc.pjax'),
  STYLE_TIMEOUT_MS = 2000,
  META_PAIR_LI = [
    ['meta[name="description"]', 'content'],
    ['link[rel="canonical"]', 'href']
  ],
  busGet = () =>
    (globalThis[BUS_KEY] ??= {
      hook_map: new Map(),
      mounted_set: new Set(),
      un_li: [],
      loaded_src: new Set(),
      inst: null,
      swapping: false
    }),
  isLocalDevHost = () => {
    const h = globalThis.location?.hostname || ''
    return h === '127.0.0.1' || h === 'localhost'
  },
  urlFull = (u) => {
    const loc = globalThis.location
    try {
      return new URL(u, loc?.href || 'http://127.0.0.1/').href
    } catch {
      return u
    }
  },
  syncHtmlAttrs = (next_doc) => {
    const src = next_doc.documentElement,
      dst = document.documentElement
    if (!src || !dst) return
    const lang = src.getAttribute('lang')
    if (lang !== null) dst.setAttribute('lang', lang)
    for (const k of ['data-out', 'data-ext']) {
      const v = src.getAttribute(k)
      if (v === null) dst.removeAttribute(k)
      else dst.setAttribute(k, v)
    }
  },
  syncHeadMeta = (next_doc) => {
    const head = document.head
    if (!head) return
    for (const [sel, attr] of META_PAIR_LI) {
      const next_el = next_doc.querySelector(sel),
        cur_el = head.querySelector(sel)
      if (next_el && cur_el) {
        cur_el.setAttribute(attr, next_el.getAttribute(attr) || '')
      }
    }
  },
  syncUniqueHeadNodes = (next_doc, sel, keyAttr) => {
    const head = document.head
    if (!head || !next_doc.head) return
    const cur_set = new Set(
      [...head.querySelectorAll(sel)].map(
        (el) => el.getAttribute(keyAttr) || ''
      )
    )
    for (const node of next_doc.head.querySelectorAll(sel)) {
      const key = node.getAttribute(keyAttr) || ''
      if (key && !cur_set.has(key)) {
        cur_set.add(key)
        head.append(document.importNode(node, true))
      }
    }
  },
  syncMathHead = (next_doc) => {
    syncUniqueHeadNodes(next_doc, 'link[rel="preload"][as="font"]', 'href')
    syncUniqueHeadNodes(next_doc, 'style[data-webc-math]', 'data-webc-math')
  },
  awaitElLoad = (el) =>
    new Promise((resolve) => {
      let settled = false
      const done = () => {
          if (settled) return
          settled = true
          clearTimeout(timer)
          resolve()
        },
        timer = setTimeout(done, STYLE_TIMEOUT_MS)
      el.addEventListener('load', done, { once: true })
      el.addEventListener('error', done, { once: true })
    }),
  syncHeadStyles = async (next_doc) => {
    const head = document.head
    if (!head || !next_doc.head) return
    const cur_set = new Set(
        [...head.querySelectorAll('link[rel="stylesheet"]')]
          .map((l) => l.getAttribute('href'))
          .filter(Boolean)
          .map(urlFull)
      ),
      wait_li = []
    for (const lnk of next_doc.head.querySelectorAll(
      'link[rel="stylesheet"]'
    )) {
      const href = lnk.getAttribute('href')
      if (!href) continue
      const abs = urlFull(href)
      if (cur_set.has(abs)) continue
      cur_set.add(abs)
      const cloned = $new('link')
      cloned.rel = 'stylesheet'
      cloned.href = href
      wait_li.push(awaitElLoad(cloned))
      head.append(cloned)
    }
    if (wait_li.length > 0) await Promise.all(wait_li)
  },
  syncHeadScripts = async (next_doc, loaded_src) => {
    const head = document.head
    if (!head || !next_doc.head) return
    const wait_li = []
    for (const sc of next_doc.head.querySelectorAll('script[src]')) {
      const src = sc.getAttribute('src')
      if (!src) continue
      const abs = urlFull(src)
      if (loaded_src.has(abs)) continue
      loaded_src.add(abs)
      const el = $new('script')
      el.type = sc.getAttribute('type') || 'module'
      el.src = src
      wait_li.push(awaitElLoad(el))
      head.append(el)
    }
    if (wait_li.length > 0) await Promise.all(wait_li)
    await Promise.resolve()
  },
  scrollToHash = (hash = '') => {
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
  seedInitialScripts = (loaded_src) => {
    for (const sc of document.querySelectorAll?.('script[src]') || []) {
      const src = sc.getAttribute('src')
      if (src) loaded_src.add(urlFull(src))
    }
  },
  mountHook = (bus, key, mountFn, main, url, path, hash) => {
    if (bus.mounted_set.has(key)) return
    bus.mounted_set.add(key)
    const un = mountFn(main, url, path, hash)
    if (typeof un === 'function') bus.un_li.push(un)
  },
  runHooks = (bus, main, url, path, hash) => {
    bus.mounted_set.clear()
    bus.swapping = true
    try {
      for (const [key, fn] of bus.hook_map.entries()) {
        mountHook(bus, key, fn, main, url, path, hash)
      }
    } finally {
      bus.swapping = false
    }
  },
  confParse = (conf_li) => {
    const cfg = {
      main: 'main.SiteMain',
      skip_li: DEFAULT_SKIP_LI,
      onSwap: null,
      onDone: null,
      cache: !isLocalDevHost()
    }
    for (const [k, v] of conf_li) {
      if (k === PJAX_MAIN) cfg.main = v
      else if (k === PJAX_SKIP) cfg.skip_li = v
      else if (k === PJAX_SWAP) cfg.onSwap = v
      else if (k === PJAX_DONE) cfg.onDone = v
      else if (k === PJAX_CACHE) cfg.cache = v
    }
    return cfg
  },
  pushUrl = (next_url) => {
    const loc = globalThis.location
    if (loc.pathname + loc.search + loc.hash !== next_url) {
      globalThis.history?.pushState?.(null, '', next_url)
    }
  }

// Numeric config keys and PJAX lifecycle APIs
export const PJAX_MAIN = 1,
  PJAX_SKIP = 2,
  PJAX_SWAP = 3,
  PJAX_DONE = 4,
  PJAX_CACHE = 5,
  pjaxHook = (key, mountFn) => {
    if (!key || typeof mountFn !== 'function') return () => {}
    const bus = busGet()
    bus.hook_map.set(key, mountFn)
    if (bus.inst && !bus.swapping && !bus.mounted_set.has(key)) {
      const [url, path, hash] = bus.inst.stateGet()
      mountHook(bus, key, mountFn, bus.inst.main_el, url, path, hash)
    }
    return () => {
      bus.hook_map.delete(key)
      bus.mounted_set.delete(key)
    }
  },
  pjaxGo = (to = '/') => {
    const inst = busGet().inst
    if (inst) return inst.go(to)
    globalThis.location?.assign?.(to)
  },
  pjaxInit = (conf_li = []) => {
    const { main, skip_li, onSwap, onDone, cache } = confParse(conf_li),
      bus = busGet(),
      main_el = typeof main === 'string' ? document.querySelector(main) : main
    if (!main_el) return [pjaxGo, () => {}]

    seedInitialScripts(bus.loaded_src)

    const page_cache = new Map(),
      scroll_map = new Map()
    let inflight = null,
      cur_key =
        (globalThis.location?.pathname || '/') +
        (globalThis.location?.search || '')

    const fetchHtml = async (path_search, signal) => {
        if (cache) {
          const hit = page_cache.get(path_search)
          if (hit !== undefined) return hit
        }
        const res = await globalThis.fetch(path_search, {
          signal,
          headers: { 'X-Requested-With': 'pjax' }
        })
        if (!res.ok) return ''
        const ct = res.headers?.get?.('content-type') || ''
        if (ct && !ct.includes('html')) return ''
        const html = await res.text()
        if (cache) page_cache.set(path_search, html)
        return html
      },
      docSwap = async (
        next_doc,
        next_url,
        next_key,
        parsed,
        next_hash,
        push
      ) => {
        if (cur_key) scroll_map.set(cur_key, globalThis.scrollY || 0)
        $unClear(bus.un_li)
        if (push) pushUrl(next_url)
        cur_key = next_key

        if (next_doc.title) document.title = next_doc.title
        syncHtmlAttrs(next_doc)
        syncHeadMeta(next_doc)
        await onSwap?.(next_doc, next_url, parsed.pathname, next_hash)

        const next_main =
          typeof main === 'string'
            ? next_doc.querySelector(main)
            : next_doc.querySelector('main') || next_doc.body
        main_el.replaceChildren(
          ...(next_main.childNodes || next_main.children || [])
        )
        bus.swapping = true
        await syncHeadScripts(next_doc, bus.loaded_src)
        runHooks(bus, main_el, next_url, parsed.pathname, next_hash)
      },
      visit = async (to = '/', push = true, pop = false, hash = '') => {
        const loc = globalThis.location,
          parsed = new URL(to, loc?.href || 'http://127.0.0.1/'),
          next_key = parsed.pathname + parsed.search,
          next_url = next_key + parsed.hash,
          next_hash = hash || parsed.hash

        if (next_key === cur_key && next_hash) {
          if (push) pushUrl(next_url)
          scrollToHash(next_hash)
          return
        }

        inflight?.abort()
        const ac = new AbortController()
        inflight = ac

        try {
          const html = await fetchHtml(next_key, ac.signal)
          if (ac.signal.aborted) return
          if (!html) {
            globalThis.location?.assign?.(next_url)
            return
          }

          const parser = new globalThis.DOMParser(),
            next_doc = parser.parseFromString(html, 'text/html'),
            next_main =
              typeof main === 'string'
                ? next_doc.querySelector(main)
                : next_doc.querySelector('main') || next_doc.body

          if (!next_main) {
            globalThis.location?.assign?.(next_url)
            return
          }

          await syncHeadStyles(next_doc)
          syncMathHead(next_doc)
          if (ac.signal.aborted) return

          await docSwap(next_doc, next_url, next_key, parsed, next_hash, push)

          if (pop) globalThis.scrollTo?.(0, scroll_map.get(next_key) || 0)
          else scrollToHash(next_hash)

          onDone?.(next_url, parsed.pathname, next_hash)
        } catch (err) {
          if (ac.signal.aborted || err?.name === 'AbortError') return
          globalThis.location?.assign?.(next_url)
        } finally {
          if (inflight === ac) inflight = null
        }
      },
      go = (to = '/') => visit(to, true, false, ''),
      onPop = () => {
        const loc = globalThis.location,
          next_url =
            (loc?.pathname || '/') + (loc?.search || '') + (loc?.hash || '')
        void visit(next_url, false, true, '')
      },
      un_link = linkBind(
        document,
        (url, same_doc, hash) => {
          if (same_doc) {
            pushUrl(url)
            scrollToHash(hash)
            return
          }
          void visit(url, true, false, hash)
        },
        skip_li
      ),
      un_pop = $on(globalThis, 'popstate', onPop)

    bus.inst = {
      go,
      main_el,
      stateGet: () => [
        cur_key + (globalThis.location?.hash || ''),
        globalThis.location?.pathname || '/',
        globalThis.location?.hash || ''
      ]
    }

    return [
      go,
      $un(
        [() => inflight?.abort(), un_link, un_pop, () => $unClear(bus.un_li)],
        () => {
          if (bus.inst?.main_el === main_el) bus.inst = null
        }
      )
    ]
  }
