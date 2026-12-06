import { DEFAULT_SKIP_LI, linkBind } from '../link/_.js'

export const pathNorm = (pathname = '/') => pathname.replace(/^\/+|\/+$/g, ''),
  // Bind History API SPA router and intercept local navigation links (browser-only)
  routeInit = (onRoute, skip_li = DEFAULT_SKIP_LI) => {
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
      ac = new AbortController(),
      un_link = linkBind(globalThis.document, (url) => go(url), skip_li)

    globalThis.addEventListener('popstate', onPop, { signal: ac.signal })
    onRoute(pathNorm(globalThis.location.pathname), go)

    return [
      go,
      () => {
        ac.abort()
        un_link()
      }
    ]
  }
