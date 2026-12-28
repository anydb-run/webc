import { $toggle, $un } from '../dom/_.js'
import { observe } from './_.js'

export const READY = 'Ready',
  SKIP = -2,
  STOP = -1,
  NEXT = 0

// Drive a WebGPU animation with visibility gating, reduced-motion pausing, and optional sleep intervals.
export default (host, tick, onState, onWake, pause_reduced = true) => {
  let last = 0,
    frame = 0,
    timer = 0,
    sleep = 0,
    ready = false,
    shown = false,
    reduced_on = false
  const active = () => ready && !(pause_reduced && reduced_on),
    show = (on) => {
      if (shown !== on) shown = $toggle(host, READY, on)
    },
    clear = () => {
      clearTimeout(timer)
      if (frame) cancelAnimationFrame(frame)
      last = frame = timer = sleep = 0
    },
    run = (now, force = false) => {
      frame = 0
      const dt = last ? Math.max(0, Math.min(0.05, (now - last) / 1000)) : 0
      last = now
      const next = tick(dt, reduced_on, force || !shown)
      show(ready && next !== SKIP)
      if (!active() || next === STOP || next === SKIP) {
        last = 0
        return
      }
      if (next > 0) {
        sleep = next
        timer = setTimeout(wake, next * 1000)
      } else {
        frame = requestAnimationFrame(run)
      }
    },
    wake = () => {
      if (!active()) return
      if (timer) {
        clearTimeout(timer)
        timer = 0
        const now = performance.now(),
          gap = Math.max(0, Math.min(sleep, (now - last) / 1000))
        sleep = 0
        onWake?.(gap)
        last = now
      }
      if (!frame) frame = requestAnimationFrame(run)
    },
    [, obsStop] = observe(host, (is_ready, is_reduced) => {
      clear()
      ready = is_ready
      reduced_on = is_reduced
      onState?.(ready, reduced_on)
      if (active()) run(performance.now(), true)
      else show(false)
    })
  return [wake, $un([clear, obsStop])]
}
