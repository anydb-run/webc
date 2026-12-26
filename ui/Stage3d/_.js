import './_.styl'
import { $motionReduce, $new, $on, $un } from '../dom/_.js'
import { onLeave } from '../dom/detach.js'
import { mount } from '../wgpu/_.js'

// Show the fallback image from JS only when WebGPU is unavailable, reduced-motion is on, or rendering fails.
export default (host, poseMake, render, animate, companion, fallback_url) => {
  let fallback_img
  const fallbackSet = (on) => {
      if (!fallback_url) return
      if (!on) {
        fallback_img?.remove()
        fallback_img = undefined
        return
      }
      if (fallback_img) return
      const img = $new('img')
      img.className = 'StageFallback'
      img.alt = ''
      img.setAttribute('aria-hidden', 'true')
      img.src = fallback_url
      fallback_img = img
      host.append?.(img)
    },
    start = () => {
      fallbackSet(false)
      return mount(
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
            [draw, stop, drop] = await render(
              device,
              el.firstElementChild,
              pose
            )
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
    },
    reduced = $motionReduce()
  if (!reduced?.matches) return $un([start(), () => fallbackSet(false)])

  fallbackSet(true)
  // Defer GPU allocation until motion is first enabled. The loop then owns changes.
  const un_li = [
      $on(reduced, 'change', () => un_li.push(start()), { once: true })
    ],
    un = $un(un_li, () => fallbackSet(false))
  un_li.push(onLeave(host, un))
  return un
}
