import { REST } from './timing.js'
import { $style, $toggle } from '../../dom/_.js'
import { flightPath, flightStep } from './flight.js'
import {
  FILL,
  HEIGHT,
  ORIGIN,
  PASS,
  REPLAY,
  SPAN,
  STRIKE,
  TAIL,
  TRAVEL
} from './pose.js'

// Rotate a narrow canvas around the logo instead of allocating a full-screen target.
export default (canvas, pose, resize) => {
  const host = canvas.parentElement
  let path, extended, pivot
  const prepare = (force, box) => {
      const flying = pose[STRIKE] < REST && pose[FILL] >= 1
      if (!flying && !path && !force && canvas.width) return true
      const { left, top, width } = box ?? host.getBoundingClientRect()
      if (!width) return false
      const unit = width / 64,
        x = left + width / 2,
        y = top + width / 2,
        full = !!(pose[REPLAY] || pose[PASS])
      if (force || flying !== !!path || full !== extended || !canvas.width) {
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
      return true
    },
    reset = () => {
      path = extended = undefined
      $toggle(canvas, 'Flight', false)
      $style(canvas, { width: '', height: '', transform: '' })
    }
  return [prepare, reset]
}
