import { $add, $attr, $b, $point } from '../../dom/_.js'

// Reuse a fixed pool of hover particles across rounds.
export default (stage) => {
  const pool = []
  let i = 0,
    last = -Infinity
  const clear = () => {
      for (const slot of pool) slot.animation.cancel()
    },
    hover = (evt) => {
      if (
        evt.buttons ||
        evt.pointerType !== 'mouse' ||
        !stage.contains(evt.target)
      )
        return
      const now = evt.timeStamp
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
    }
  return [clear, hover]
}
