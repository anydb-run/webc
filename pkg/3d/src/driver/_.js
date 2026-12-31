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
      const pending = pages.get(browser)
      if (!pending) {
        const opening = open(url, browser, size)
        pages.set(browser, opening)
        // A signal can arrive while the driver is still opening its window.
        scope.defer(async () => {
          if (pages.get(browser) !== opening) return
          const [, , , close] = await opening
          await close()
        })
        let page
        try {
          page = await opening
        } catch (err) {
          pages.delete(browser)
          throw err
        }
        if (scope.disposed) throw Error('Browser session closed')
        return page
      }
      const page = await pending
      if (scope.disposed) throw Error('Browser session closed')
      const [, , , , [goto, resize]] = page
      await resize(...size)
      await goto(url)
      return page
    }
    return scope
  }
