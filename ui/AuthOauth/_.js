import './_.styl'
import { $add, $div } from '../dom/_.js'
import { lazySlot } from '../lazyMount/_.js'
import { loadDefault } from '../preload/_.js'
import { PLUG_OAUTH, PROVIDER } from '../user/_.js'

const view = /*#__PURE__*/ loadDefault(() => import('./view.js'))

// Return a pluggable third-party OAuth tuple for Auth.
export default (authorize, provider_li = []) => {
  const mount = (dom, run, un_li, primary = true) => {
      if (!provider_li.length) return
      const title = $div('AuthDivider')
      $add(dom, title)
      lazySlot(
        dom,
        un_li,
        view,
        (fn) => fn(dom, title, authorize, provider_li, run, un_li),
        primary ? undefined : null
      )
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
