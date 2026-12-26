import { DEFAULT_SIZE } from '../const.js'
import { chromeOpen } from './chrome.js'
import { signalGuard } from './proc.js'
import { safariOpen } from './safari.js'
import { webkitOpen } from './webkit.js'

export const browserList = (browser, fallback = 'chrome') => {
    if (browser === 'both') return ['chrome', 'webkit']
    if (browser === 'all') return ['chrome', 'webkit', 'safari']
    return [browser || fallback]
  },
  // Open headless Chrome, offscreen WebKit, or real Safari with [evalAsync, capturePng, waitReady, close, nav].
  browserOpen = (url, browser = 'chrome', opt_li = []) => {
    if (browser === 'chrome') return chromeOpen(url, opt_li)
    if (browser === 'webkit') return webkitOpen(url, opt_li)
    if (browser === 'safari') return safariOpen(url, opt_li)
    return Promise.reject(
      new Error(
        'Unsupported browser: ' + browser + ' (use chrome, webkit or safari)'
      )
    )
  },
  // A verification run owns one window/runner per browser. Signal interrupts dispose all of them.
  browserSession = (open = browserOpen) => {
    const scope = new AsyncDisposableStack(),
      pages = new Map()
    scope.defer(signalGuard(() => scope.disposeAsync()))
    scope.page = async (url, browser, size = DEFAULT_SIZE) => {
      if (scope.disposed) throw Error('Browser session closed')
      let page = pages.get(browser)
      if (!page) {
        page = await open(url, browser, size)
        const [, , , close] = page
        scope.defer(close)
        pages.set(browser, page)
      } else {
        const [, , , , [goto, resize]] = page
        await goto(url)
        await resize(...size)
      }
      return page
    }
    return scope
  }
