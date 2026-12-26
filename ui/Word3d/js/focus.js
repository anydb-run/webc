import { $on, $pointX, $un } from '../../dom/_.js'
import { READY } from '../../wgpu/loop.js'
import { pointHost } from '../../wgpu/point.js'
import { clamp, follow } from '../../ease/_.js'
import { FOCUS, STRENGTH } from '../../wgpu/draft/letter.js'

// Targets must have the same precision as the uniform for the loop to sleep.
export default (host, params, wake, aim, brief) => {
  let x = 0,
    active = 0,
    hold = 0
  const move = (rect, point) => {
      if (!rect.width) return
      x = Math.fround(clamp($pointX(rect, point)))
      if (!params[STRENGTH]) params[FOCUS] = x
      active = 1
      aim?.((x - 0.5) * 0.42, -0.12)
    },
    relax = () => {
      active = hold = 0
      aim?.(0, 0)
    },
    bind = (el) => {
      const [locate, stop, reset] = pointHost(el, move, relax, wake),
        tap = $on(el, 'tap', (event) => {
          if (event.pointerType !== 'touch' || !host.classList.contains(READY))
            return
          move(el.getBoundingClientRect(), event)
          hold = 0.18
          wake()
        })
      return [locate, $un([stop, tap]), reset]
    },
    [locate, stop, reset] = bind(host),
    [locateBrief, stopBrief, resetBrief] = brief ? bind(brief) : [],
    step = (dt) => {
      locate()
      locateBrief?.()
      if (hold && (hold -= dt) <= 0) relax()
      params[FOCUS] = follow(params[FOCUS], x, 20, dt, 0.001)
      params[STRENGTH] = follow(
        params[STRENGTH],
        active,
        active ? 17 : 9,
        dt,
        0.001
      )
      return hold > 0 || params[FOCUS] !== x || params[STRENGTH] !== active
    }
  return [
    step,
    brief ? $un([stop, stopBrief]) : stop,
    () => {
      reset()
      resetBrief?.()
    }
  ]
}
