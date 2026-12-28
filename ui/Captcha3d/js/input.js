import { $attr, $hub, $on, $point, $toggle, $un } from '../../dom/_.js'
import deviceOf from './device.js'
import pointer from '../../dom/pointer.js'
import { ray_li, aimNearest } from './aim.js'
import {
  AIM_CENTER,
  AIM_MASK,
  TRIGGER,
  TICK_MS,
  WIDTH,
  OTHER
} from './rules.js'

const captureRelease = (el, id) => {
  if (id !== undefined && el.hasPointerCapture(id)) el.releasePointerCapture(id)
}

export default (root, rail, button, active, track) => {
  let drag,
    trigger,
    anchor,
    start_y,
    elevation = 0,
    key = false,
    pressed,
    pressed_at,
    over = false,
    aim,
    input = OTHER,
    hint
  const down = () => key || trigger !== undefined,
    fireSet = (keyboard, pointer_id) => {
      // Keep the aim at press time, including a tap released between ticks.
      const was_down = down()
      key = keyboard
      trigger = pointer_id
      const firing = down()
      if (was_down === firing) return
      if (firing && pressed === undefined) {
        pressed = aim | TRIGGER
        pressed_at = performance.now()
      }
      $toggle(button, 'Firing', firing)
    },
    position = (e) => $point(root, e, WIDTH, 2),
    guideHide = () => {
      clearTimeout(hint)
      $toggle(root, 'Guide', false)
    },
    aimSet = (value) => {
      if (aim === value) return
      aim = value
      $attr(rail, 'aria-valuenow', aim)
    },
    move = (e) => {
      if (e.isTrusted === false || e.pointerId !== drag) return
      const [x, y] = position(e)
      aimSet(aimNearest(x - anchor))
      // Vertical travel only tilts the model. It never changes the replay ray.
      elevation = Math.max(-0.32, Math.min(0.32, start_y - y))
    },
    end = ({ pointerId }) => {
      if (drag === pointerId) {
        drag = undefined
        track?.(drag)
      }
      if (trigger === pointerId) fireSet(key, undefined)
    },
    canPress = (e) => e.isTrusted !== false && e.button === 0 && active(),
    start = (e) => {
      if (!canPress(e)) return
      guideHide()
      const target = e.currentTarget
      if (target === rail) {
        if (drag !== undefined) return
        drag = e.pointerId
        input = deviceOf(e.pointerType)
        track?.(drag)
        const [x, y] = position(e)
        anchor = x - ray_li[aim].mount_x
        start_y = y + elevation
      } else {
        if (trigger !== undefined) return
        fireSet(key, e.pointerId)
        if (input === OTHER) input = deviceOf(e.pointerType)
      }
      target.setPointerCapture(e.pointerId)
      target.focus({ preventScroll: true })
    },
    release = () => {
      captureRelease(rail, drag)
      captureRelease(button, trigger)
      if (drag !== undefined) track?.(undefined)
      drag = undefined
      fireSet(false, undefined)
      pressed = undefined
      guideHide()
    },
    keyDown = (e) => {
      if (
        e.isTrusted === false ||
        e.code !== 'KeyF' ||
        !active() ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      )
        return
      if (!root.contains(e.target) && (e.target !== document.body || !over))
        return
      e.preventDefault()
      if (e.repeat) return
      guideHide()
      fireSet(true, trigger)
    },
    keyUp = (e) => {
      if (e.code === 'KeyF') fireSet(false, trigger)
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
      pointer(button, null, end),
      $hub(window, 'keydown', keyDown),
      $hub(window, 'keyup', keyUp),
      $hub(window, 'blur', release),
      $on(root, 'focusout', (e) => {
        if (!root.contains(e.relatedTarget)) fireSet(false, trigger)
      }),
      $on(root, 'pointerdown', (e) => {
        if (
          !canPress(e) ||
          drag !== undefined ||
          down() ||
          rail.contains(e.target) ||
          button.contains(e.target)
        )
          return
        $toggle(root, 'Guide', true)
        clearTimeout(hint)
        hint = setTimeout(guideHide, 2000)
      }),
      () => clearTimeout(hint)
    ])
  return {
    get elevation() {
      return elevation
    },
    reset() {
      elevation = 0
      input = OTHER
      aimSet(AIM_CENTER)
      guideHide()
    },
    advance(game, start, tick) {
      // A missed frame may repeat a continuous hold, never a tap.
      if (game.tick < tick) {
        const previous = game.commands[game.tick - 1],
          command =
            down() && pressed === undefined ? previous : previous & AIM_MASK
        while (game.tick < tick) {
          if (game.step(command)) return true
        }
      }
      if (pressed === undefined) return game.step(down() ? aim | TRIGGER : aim)
      const command = pressed
      pressed = undefined
      return game.step(command, (pressed_at - start) / TICK_MS)
    },
    get type() {
      return input
    },
    release,
    drop
  }
}
