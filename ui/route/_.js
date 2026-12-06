const STATIC_PREFIX_LI = ['/doc/', '/ls/', '/_i18n/', '/i18n/', '/static/'],
  isStaticPath = (pathname, skip_li) =>
    skip_li.some((prefix) => pathname.startsWith(prefix))

export const pathNorm = (pathname = '/') => pathname.replace(/^\/+|\/+$/g, ''),
  // Bind History API SPA router and intercept local navigation links (browser-only)
  routeInit = (onRoute, skip_li = STATIC_PREFIX_LI) => {
    const go = (to = '/') => {
        const next_path = to.startsWith('/') ? to : '/' + to
        if (globalThis.location.pathname !== next_path) {
          globalThis.history.pushState(null, '', next_path)
        }
        onRoute(pathNorm(globalThis.location.pathname), go)
      },
      onPop = () => {
        onRoute(pathNorm(globalThis.location.pathname), go)
      },
      onClick = (e) => {
        if (e.defaultPrevented || e.button !== 0) return
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        const link = e.target?.closest?.('a')
        if (!link || link.target) return
        const href = link.getAttribute?.('href')
        if (!href || !href.startsWith('/')) return
        const { pathname } = new URL(
          href,
          globalThis.location.origin || 'http://local'
        )
        if (isStaticPath(pathname, skip_li)) return
        e.preventDefault()
        go(href)
      },
      ac = new AbortController()

    globalThis.addEventListener('popstate', onPop, { signal: ac.signal })
    globalThis.document.addEventListener('click', onClick, {
      signal: ac.signal
    })
    onRoute(pathNorm(globalThis.location.pathname), go)

    return [go, () => ac.abort()]
  }
