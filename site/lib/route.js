const STATIC_PREFIX_LI = ['/doc/', '/ls/', '/_i18n/', '/i18n/', '/static/'],
  isStaticPath = (pathname) => {
    for (let i = 0; i < STATIC_PREFIX_LI.length; ++i) {
      if (pathname.startsWith(STATIC_PREFIX_LI[i])) return true
    }
    return false
  }

export const pathNorm = (pathname = '/') => pathname.replace(/^\/+|\/+$/g, ''),
  // Bind History API SPA router and intercept local navigation links
  routeInit = (onRoute) => {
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
        const pathname = href.split('?')[0].split('#')[0]
        if (isStaticPath(pathname)) return
        e.preventDefault()
        go(href)
      }

    globalThis.addEventListener('popstate', onPop)
    globalThis.document.addEventListener('click', onClick)
    onRoute(pathNorm(globalThis.location.pathname), go)

    const unmount = () => {
      globalThis.removeEventListener('popstate', onPop)
      globalThis.document.removeEventListener('click', onClick)
    }

    return [go, unmount]
  }
