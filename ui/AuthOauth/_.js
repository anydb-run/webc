import './_.styl'
import { lazySlot } from '../lazyMount/_.js'
import preload from '../preload/_.js'
import { PLUG_OAUTH, PROVIDER } from '../user/_.js'

const [loadView, cachedView] = preload(
  async () => (await import('./view.js')).default
)

// Return a pluggable third-party OAuth tuple for Auth.
export default (authorize, provider_li = []) => {
  const mount = (dom, run, un_li) => {
      if (!provider_li.length) return
      const render = cachedView(),
        apply = (fn) => fn(dom, authorize, provider_li, run, un_li)
      if (render) return apply(render)
      lazySlot(dom, un_li, loadView, apply)
    },
    match = (via) => {
      const found = provider_li.find(([, , id]) => id === via)
      if (!found) return null
      return [
        () => found[0],
        (run, uid, target) => run(authorize, [via, uid], PROVIDER, target)
      ]
    }
  return [PROVIDER, PLUG_OAUTH, '', provider_li, mount, match]
}
