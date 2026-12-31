import cachedLoad from '../rx/cache.js'
import { hook } from '../rx/_.js'
import { LANG, onLang } from './_.js'
import { moduleLoad, onClose } from './load.js'
import { viewBind } from './ready.js'

// Mixed imports of the macro and regular language APIs must share one runtime.
export * from './_.js'

const DEV_MAP = /*#__PURE__*/ new Map(),
  devState = (key) => {
    if (!DEV_MAP.has(key)) {
      const [on, refresh] = hook()
      DEV_MAP.set(key, { cache: new Map(), on, refresh, version: 0 })
    }
    return DEV_MAP.get(key)
  }

onClose(() => DEV_MAP.clear())

export const DEV_I18N_PREFIX = '/_i18n/',
  devWait = (key, code) => {
    const { cache, version } = devState(key),
      url =
        DEV_I18N_PREFIX +
        key +
        '/' +
        code +
        '.js' +
        (version ? '?v=' + version : '')
    return cachedLoad(cache, url, moduleLoad)
  },
  i18nDev = (key, apply) => {
    const { on } = devState(key)
    return viewBind(
      (refresh) => {
        const un = onLang(refresh),
          off = on(refresh)
        return () => {
          off()
          un()
        }
      },
      devWait.bind(null, key),
      apply
    )
  },
  i18nDevDrop = (key) => {
    const state = DEV_MAP.get(key)
    if (!state) return
    ++state.version
    state.cache.clear()
    if (LANG) state.refresh(LANG)
  },
  // Standalone previews and site development share the same SSE lifetime.
  devWatch = (path, refresh = i18nDevDrop) => {
    if (typeof EventSource !== 'function') return () => {}
    const es = new EventSource(path),
      stop = () => {
        window.removeEventListener('pagehide', stop)
        es.close()
      }
    es.onmessage = ({ data }) => {
      if (data) refresh(data)
    }
    window.addEventListener('pagehide', stop, { once: true })
    return stop
  }
