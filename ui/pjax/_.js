import { DEFAULT_SKIP_LI, linkBind } from '../link/_.js'

const BUS_KEY = Symbol.for('webc.pjax'),
  STYLE_TIMEOUT_MS = 2000,
  busGet = () =>
    (globalThis[BUS_KEY] ??= [
      new Map(),
      new Set(),
      [],
      new Set(),
      null,
      false
    ]),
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
    const desc_next = next_doc.querySelector('meta[name="description"]'),
      desc_cur = document.head?.querySelector('meta[name="description"]')
    if (desc_next && desc_cur) {
      desc_cur.setAttribute('content', desc_next.getAttribute('content') || '')
    }
    const canon_next = next_doc.querySelector('link[rel="canonical"]'),
      canon_cur = document.head?.querySelector('link[rel="canonical"]')
    if (canon_next && canon_cur) {
      canon_cur.setAttribute('href', canon_next.getAttribute('href') || '')
    }
  },
  syncMathHead = (next_doc) => {
    const head = document.head
    if (!head || !next_doc.head) return
    const math_font = next_doc.head.querySelector(
      'link[rel="preload"][as="font"]'
    )
    if (math_font) {
      const href = math_font.getAttribute('href') || ''
      if (href) {
        const exists = [
          ...head.querySelectorAll('link[rel="preload"][as="font"]')
        ].some((l) => l.getAttribute('href') === href)
        if (!exists) head.append(document.importNode(math_font, true))
      }
    }
    for (const st of next_doc.head.querySelectorAll('style[data-webc-math]')) {
      const id = st.getAttribute('data-webc-math') || '',
        has = [...head.querySelectorAll('style[data-webc-math]')].some(
          (el) => (el.getAttribute('data-webc-math') || '') === id
        )
      if (!has) head.append(document.importNode(st, true))
    }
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
      const cloned = document.createElement('link')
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
      const el = document.createElement('script')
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
  unmountAll = (un_li) => {
    for (let i = un_li.length - 1; i >= 0; --i) {
      try {
        un_li[i]()
      } catch {}
    }
    un_li.length = 0
  },
  mountHook = (bus, key, mountFn, main, url, path, hash) => {
    const [, mounted_set, un_li] = bus
    if (mounted_set.has(key)) return
    mounted_set.add(key)
    const un = mountFn(main, url, path, hash)
    if (typeof un === 'function') un_li.push(un)
  },
  runHooks = (bus, main, url, path, hash) => {
    const [hook_map, mounted_set] = bus
    mounted_set.clear()
    bus[5] = true
    try {
      for (const [key, fn] of hook_map.entries()) {
        mountHook(bus, key, fn, main, url, path, hash)
      }
    } finally {
      bus[5] = false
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
    const bus = busGet(),
      [hook_map, mounted_set, , , inst] = bus
    hook_map.set(key, mountFn)
    if (inst && !bus[5] && !mounted_set.has(key)) {
      const [url, path, hash] = inst[2]()
      mountHook(bus, key, mountFn, inst[1], url, path, hash)
    }
    return () => {
      hook_map.delete(key)
      mounted_set.delete(key)
    }
  },
  pjaxGo = (to = '/') => {
    const inst = busGet()[4]
    if (inst) return inst[0](to)
    globalThis.location?.assign?.(to)
  },
  pjaxInit = (conf_li = []) => {
    let main = 'main.SiteMain',
      skip_li = DEFAULT_SKIP_LI,
      onSwap = null,
      onDone = null,
      cache = !isLocalDevHost()

    for (const [k, v] of conf_li) {
      if (k === PJAX_MAIN) main = v
      else if (k === PJAX_SKIP) skip_li = v
      else if (k === PJAX_SWAP) onSwap = v
      else if (k === PJAX_DONE) onDone = v
      else if (k === PJAX_CACHE) cache = v
    }

    const bus = busGet(),
      [, , un_li, loaded_src] = bus,
      main_el = typeof main === 'string' ? document.querySelector(main) : main
    if (!main_el) return [pjaxGo, () => {}]

    seedInitialScripts(loaded_src)

    const page_cache = new Map(),
      scroll_map = new Map()
    let inflight = null,
      cur_key =
        (globalThis.location?.pathname || '/') +
        (globalThis.location?.search || '')

    const saveScroll = (key) => {
        if (key) scroll_map.set(key, globalThis.scrollY || 0)
      },
      fetchHtml = async (path_search, signal) => {
        if (cache && page_cache.has(path_search)) {
          return page_cache.get(path_search)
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
      visit = async (to = '/', push = true, pop = false, hash = '') => {
        const loc = globalThis.location,
          parsed = new URL(to, loc?.href || 'http://127.0.0.1/'),
          next_key = parsed.pathname + parsed.search,
          next_url = next_key + parsed.hash,
          next_hash = hash || parsed.hash

        if (next_key === cur_key && next_hash) {
          if (push && loc.pathname + loc.search + loc.hash !== next_url) {
            globalThis.history?.pushState?.(null, '', next_url)
          }
          scrollToHash(next_hash)
          return
        }

        if (inflight) inflight.abort()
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

          saveScroll(cur_key)
          unmountAll(un_li)

          if (push && loc.pathname + loc.search + loc.hash !== next_url) {
            globalThis.history?.pushState?.(null, '', next_url)
          }
          cur_key = next_key

          if (next_doc.title) document.title = next_doc.title
          syncHtmlAttrs(next_doc)
          syncHeadMeta(next_doc)

          if (onSwap)
            await onSwap(next_doc, next_url, parsed.pathname, next_hash)

          main_el.replaceChildren(
            ...(next_main.childNodes || next_main.children || [])
          )

          bus[5] = true
          await syncHeadScripts(next_doc, loaded_src)
          runHooks(bus, main_el, next_url, parsed.pathname, next_hash)

          if (pop) {
            globalThis.scrollTo?.(0, scroll_map.get(next_key) || 0)
          } else {
            scrollToHash(next_hash)
          }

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
            const cur_full =
              (globalThis.location?.pathname || '/') +
              (globalThis.location?.search || '') +
              (globalThis.location?.hash || '')
            if (url !== cur_full) {
              globalThis.history?.pushState?.(null, '', url)
            }
            scrollToHash(hash)
            return
          }
          void visit(url, true, false, hash)
        },
        skip_li
      ),
      pop_ac = new AbortController()

    globalThis.addEventListener?.('popstate', onPop, { signal: pop_ac.signal })

    bus[4] = [
      go,
      main_el,
      () => [
        cur_key + (globalThis.location?.hash || ''),
        globalThis.location?.pathname || '/',
        globalThis.location?.hash || ''
      ]
    ]

    const unmount = () => {
      inflight?.abort()
      un_link()
      pop_ac.abort()
      unmountAll(un_li)
      if (bus[4]?.[1] === main_el) bus[4] = null
    }

    return [go, unmount]
  }
