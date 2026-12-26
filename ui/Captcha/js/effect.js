import {
  $add,
  $attr,
  $b,
  $div,
  $motionReduce,
  $point,
  $rm
} from '../../dom/_.js'
import { WIDTH, HEIGHT } from '../../Captcha3d/js/motion.js'
import pointOn from '../../dom/point.js'
import { BURST_MS } from './uiConst.js'

// Throw facets out from the recorded press. Only transforms and opacity animate.
const shards = (x, y) => {
  const burst = $div('CapBurst'),
    phase = Math.random() * 360
  $attr(burst, 'aria-hidden', 'true')
  $attr(
    burst,
    'style',
    'left:' + (x * 100) / WIDTH + '%;top:' + (y * 100) / HEIGHT + '%'
  )
  for (let i = 0; i < 20; ++i) {
    const shard = $b(),
      angle = phase + i * 18 + Math.random() * 11,
      reach = 55 + Math.random() * 67,
      spin = Math.random() * 180 - 90
    $attr(
      shard,
      'style',
      '--ray:' + angle + 'deg;--reach:' + reach + 'px;--spin:' + spin + 'deg'
    )
    $add(burst, shard)
  }
  return burst
}

// A fixed pool bounds the cost of high-frequency pointer events. Never draw
// particles into the board or the GPU surface.
export default (stage, enabled) => {
  const pool = [],
    reduced = $motionReduce()
  let i = 0,
    last = -Infinity,
    burst,
    timer
  const clear = () => {
      clearTimeout(timer)
      if (burst) $rm(burst)
      burst = undefined
      for (const slot of pool) slot.animation.cancel()
    },
    flash = (x, y) => {
      clear()
      if (reduced?.matches) return
      burst = shards(x, y)
      $add(stage, burst)
      timer = setTimeout(clear, BURST_MS)
    },
    off = pointOn(stage, (evt) => {
      if (
        !enabled() ||
        reduced?.matches ||
        !evt.isPrimary ||
        evt.pointerType !== 'mouse' ||
        evt.buttons
      )
        return
      const now = evt.timeStamp ?? performance.now()
      if (now - last < 26) return
      last = now
      const [x, y] = $point(stage, evt, 100, 100)
      if (x < 0 || x > 100 || y < 0 || y > 100) return
      let slot = pool[i]
      if (!slot) {
        const star = $b('CapSpark')
        $attr(star, 'aria-hidden', 'true')
        $add(stage, star)
        slot = pool[i] = { star }
      }
      i = (i + 1) % 12
      const { star, animation } = slot
      animation?.cancel()
      star.style.left = x + '%'
      star.style.top = y + '%'
      const drift = Math.random() * 24 - 12
      slot.animation = star.animate(
        [
          { opacity: 1, transform: 'scale(.45)' },
          { opacity: 0.95, offset: 0.25, transform: 'scale(1) rotate(18deg)' },
          {
            opacity: 0,
            transform:
              'translate(' + drift + 'px,-15px) rotate(92deg) scale(.1)'
          }
        ],
        290
      )
    })
  return [flash, clear, off]
}
