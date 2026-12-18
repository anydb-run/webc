import { $style, $toggle } from '../../../ui/dom/_.js'
import {
  flightPath,
  flightStep,
  HEIGHT,
  ORIGIN,
  PASS,
  REPLAY,
  REST,
  SPAN,
  STRIKE,
  TAIL,
  TRAVEL
} from './motion.js'

// Rotate a narrow canvas around the logo instead of allocating a full-screen target.
export default (canvas, pose, resize) => {
  const host = canvas.parentElement
  let path, extended, pivot
  return (force) => {
    const flying = pose[STRIKE] < REST
    if (!flying && !path && !force) return
    const { left, top, width } = host.getBoundingClientRect(),
      unit = width / 64,
      x = left + width / 2,
      y = top + width / 2,
      full = !!(pose[REPLAY] || pose[PASS])
    if (force || flying !== !!path || full !== extended) {
      extended = full
      path = flying
        ? flightPath(
            x,
            y,
            unit,
            document.documentElement.clientWidth,
            innerHeight,
            full
          )
        : null
      const [above, below] = path || [SPAN / 2, SPAN / 2],
        height = above + below
      pivot = -above * unit
      $toggle(canvas, 'Flight', flying)
      $style(canvas, {
        width: SPAN * unit + 'px',
        height: height * unit + 'px',
        transform: ''
      })
      pose[HEIGHT] = height
      pose[ORIGIN] = below
      pose[TRAVEL] = pose[TAIL] = 0
      resize(unit, height)
    }
    if (path) {
      const angle = flightStep(pose, path)
      canvas.style.transform =
        'translate(' +
        x +
        'px,' +
        y +
        'px) rotate(' +
        angle +
        'rad) translate(-50%,' +
        pivot +
        'px)'
    }
  }
}
