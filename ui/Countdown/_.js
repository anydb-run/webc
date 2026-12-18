import './_.styl'
import { $add, $attr, $motionReduce, $span, $txt, $unRoot } from '../dom/_.js'

const FPS = 24,
  ANGLE = '--countdown-angle',
  sweep = (ring, left, duration) => {
    const angle = left / duration + 'turn'
    ring.style.setProperty(ANGLE, angle)
    if ($motionReduce()?.matches) return
    const steps = Math.max(1, Math.round((left * FPS) / 1000)),
      animation = ring.animate([{ [ANGLE]: angle }, { [ANGLE]: '0turn' }], {
        duration: left,
        easing: 'steps(' + steps + ')',
        fill: 'both'
      })
    // A hidden tab may not get its first animation frame until much later.
    animation.startTime = performance.now()
    return animation
  }

// The arc and the seconds label share a deadline but update at different rates.
export default (dom, onTick) => {
  let timer, animation
  const ring = $span('Countdown'),
    stop = () => {
      clearTimeout(timer)
      animation?.cancel()
      animation = undefined
    },
    init = (seconds, end = Date.now() + seconds * 1000) => {
      stop()
      const tick = () => {
        const left = Math.max(0, end - Date.now()),
          rest = Math.ceil(left / 1000)
        ring.hidden = !rest
        if (rest) {
          animation ??= sweep(ring, left, seconds * 1000)
          timer = setTimeout(tick, left - (rest - 1) * 1000)
        } else stop()
        $txt(ring, rest)
        onTick?.(rest)
      }
      tick()
    }
  ring.hidden = true
  $attr(ring, 'role', 'timer')
  $add(dom, ring)
  return [init, $unRoot(ring, [stop])]
}
