import { $attr, $hub, $on, $point, $toggle, $un } from '../../dom/_.js'
import { OTHER, deviceOf } from './device.js'
import pointer from '../../dom/pointer.js'
import { TRAVEL, WIDTH, TRIGGER } from './motion.js'

export default (root, rail, button, active, track) => {
  let drag,
    trigger,
    anchor,
    firing = false,
    sampled = false,
    interrupted = false,
    over = false,
    aim = 64,
    input = OTHER,
    hint
  const fire = () => firing || trigger !== undefined,
    highlight = () => {
      const down = fire()
      // Preserve a release even if the next press falls within the same tick.
      if (sampled && !down) interrupted = true
      $toggle(button, 'Firing', down)
    },
    position = (e) => ($point(root, e, WIDTH)[0] * 127) / TRAVEL,
    aimSet = (value) => {
      aim = Math.min(127, Math.max(0, Math.round(value)))
      $attr(rail, 'aria-valuenow', aim)
    },
    move = (e) => {
      if (e.pointerId === drag) aimSet(position(e) - anchor)
    },
    end = ({ pointerId }) => {
      if (drag === pointerId) {
        drag = undefined
        track?.(drag)
      }
      if (trigger === pointerId) {
        trigger = undefined
        highlight()
      }
    },
    start = (e) => {
      if (!active() || e.button !== 0) return
      const target = e.currentTarget
      if (target === rail) {
        if (drag !== undefined) return
        drag = e.pointerId
        input = deviceOf(e.pointerType)
        track?.(drag)
        anchor = position(e) - aim
      } else {
        if (trigger !== undefined) return
        trigger = e.pointerId
        if (input === OTHER) input = deviceOf(e.pointerType)
        highlight()
      }
      target.setPointerCapture(e.pointerId)
      target.focus({ preventScroll: true })
    },
    clearFire = () => {
      firing = false
      highlight()
    },
    release = () => {
      if (drag !== undefined) track?.(undefined)
      trigger = drag = undefined
      clearFire()
    },
    keyDown = (e) => {
      if (e.code !== 'KeyF' || !active() || e.metaKey || e.ctrlKey || e.altKey)
        return
      if (!root.contains(e.target) && (e.target !== document.body || !over))
        return
      e.preventDefault()
      if (e.repeat) return
      firing = true
      highlight()
    },
    keyUp = (e) => {
      if (e.code === 'KeyF') clearFire()
    },
    drop = $un([
      $on(root.parentNode, 'pointerenter', () => {
        over = true
      }),
      $on(root.parentNode, 'pointerleave', () => {
        over = false
      }),
      $on(rail, 'pointerdown', start),
      $on(button, 'pointerdown', start),
      pointer(rail, move, end),
      $on(button, 'lostpointercapture', end),
      $on(button, 'pointerup', end),
      $on(button, 'pointercancel', end),
      $hub(window, 'keydown', keyDown),
      $hub(window, 'keyup', keyUp),
      $hub(window, 'blur', release),
      $on(root, 'focusout', (e) => {
        if (!root.contains(e.relatedTarget)) clearFire()
      }),
      $on(root, 'pointerdown', (e) => {
        if (!active() || rail.contains(e.target) || button.contains(e.target))
          return
        $toggle(root, 'Guide', true)
        clearTimeout(hint)
        hint = setTimeout(() => $toggle(root, 'Guide', false), 1400)
      }),
      () => clearTimeout(hint)
    ])
  return {
    reset() {
      input = OTHER
      sampled = interrupted = false
      aimSet(64)
      clearTimeout(hint)
      $toggle(root, 'Guide', false)
    },
    read() {
      sampled = !interrupted && fire()
      interrupted = false
      return aim | (sampled ? TRIGGER : 0)
    },
    type: () => input,
    release,
    drop
  }
}
