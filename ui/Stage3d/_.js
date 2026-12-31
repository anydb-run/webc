import './_.styl'
import { $motionReduce, $un } from '../dom/_.js'
import { mount } from '../wgpu/_.js'
import stageHost from './host.js'

export default (host, poseMake, render, animate, companion, fallback_url) =>
  stageHost(host, fallback_url, (fallbackSet) =>
    mount(
      host,
      async (device, el, un, keep) => {
        let sync, detach, comp_hide, connect, rest
        const pose = poseMake(),
          loadComp = async () => {
            try {
              const [update, release, reset, link, idle] = await companion(
                device,
                el,
                pose
              )
              detach = $un([release, reset])
              // Register independently: the main pipeline may fail before this one settles.
              if (!keep(detach)) return
              sync = update
              connect = link
              rest = idle
              comp_hide = reset
            } catch {
              // A secondary surface can keep its own SVG independently.
            }
          },
          pending = companion ? loadComp() : null,
          [draw, stop, drop] = await render(device, el.firstElementChild, pose)
        if (!keep(stop)) return
        if (pending) {
          await pending
          if (!keep()) return
        }
        const hide = () => {
            drop?.()
            if (sync) comp_hide()
            if ($motionReduce()?.matches) fallbackSet(true)
          },
          frame = (force, rect, idle) => {
            try {
              if (draw(force, rect) === false) {
                hide()
                return false
              }
            } catch {
              fallbackSet(true)
              un()
              return false
            }
            fallbackSet(false)
            if (sync) {
              try {
                sync(force, rect)
                if (idle) rest?.()
              } catch {
                sync = undefined
                detach()
              }
            }
            if (idle) drop?.()
            return true
          }
        return animate(el, pose, frame, hide, connect)
      },
      () => fallbackSet(true)
    )
  )
