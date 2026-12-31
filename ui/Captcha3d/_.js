import './_.styl'
import { $add, $attr, $toggle, $div, $new, $unRoot } from '../dom/_.js'
import { mount } from '../wgpu/_.js'
import { verticesRead, seedRead } from './js/field.js'
import motion, { CHANGE } from './js/motion.js'
import { FIELD_SIZE, BOARD_MS, TICK_COUNT, TICK_MS, WIDTH } from './js/rule.js'
import render from './js/render.js'
import { poseMake, poseWrite } from './js/pose.js'
import { sceneFrame } from './js/geometry.js'
import view from './js/view.js'
import controls from './js/input.js'

// A fixed-step simulation and continuous rendering share the same time origin.
export default (stage, track, hint, onRound) => {
  const panel = $div('Captcha3d'),
    root = sceneFrame('FlightScene'),
    canvas = $new('canvas')
  $attr(canvas, 'aria-hidden', 'true')
  $attr(root, 'data-3d', 'gpu')
  $add(root, canvas)
  $add(panel, root)
  $add(stage, panel)
  let active = true,
    done = true,
    game,
    onBreak,
    onExpire,
    start,
    finished,
    frame,
    alarm,
    present,
    pending,
    unmount,
    release,
    dirty = true
  const { button, rail, label, paint, un } = view(root),
    pose = poseMake(),
    live = () => active && !done,
    input = controls(root, rail, button, () => live() && !finished, track),
    animate = async (device, el, _detach, keep) => {
      const [draw, destroy, hide] = await render(device, canvas, pose, hint)
      if (!keep(destroy)) return
      present = () => {
        let shown
        try {
          const width = dirty && el.clientWidth
          if (width) {
            const scale = WIDTH / width
            pose.timer[0] = label.offsetWidth * scale
            pose.timer[1] = label.offsetHeight * scale * 0.5
          }
          shown = draw(dirty) !== false
        } catch {
          lost()
          return
        }
        if (dirty) $toggle(root, 'Ready', shown)
        if (!shown) hide()
        dirty = !shown
      }
      const resize = new window.ResizeObserver(() => {
        dirty = true
        // CSS may settle after an unfocused preview has stopped its RAF.
        if (!active && !done && !document.hidden) {
          present()
          hide()
        }
      })
      resize.observe(root)
      resize.observe(label)
      if (hint) resize.observe(hint)
      release = hide
      pending.resolve()
      return () => {
        stop()
        resize.disconnect()
        $toggle(root, 'Ready', false)
        release = present = undefined
      }
    },
    lost = () => {
      const running = !done
      pending?.reject(new Error('WebGPU unavailable'))
      pending = undefined
      unmount?.()
      if (running) expire()
    },
    prepare = () => {
      if (!pending) {
        pending = Promise.withResolvers()
        unmount = mount(root, animate, lost)
      }
      return pending.promise
    },
    pause = () => {
      input.release()
      release?.()
      window.cancelAnimationFrame(frame)
    },
    stop = () => {
      if (done) return
      done = true
      panel.inert = true
      clearTimeout(alarm)
      pause()
    },
    run = (at) => {
      if (!live()) return
      // RAF may carry a stale timestamp after a long task.
      at = Math.max(at, performance.now())
      const ms = at - start,
        elapsed = ms / TICK_MS,
        tick = Math.floor(elapsed)
      if (!finished && game.tick <= tick) {
        if (tick >= TICK_COUNT) return expire()
        const round = game.round
        if (input.advance(game, start, tick)) {
          // Freeze the answer at impact. The last burst is presentation only.
          finished = game.tick > tick ? ms : (game.tick - 1) * TICK_MS
          clearTimeout(alarm)
          panel.inert = true
          input.release()
        }
        if (game.round !== round) onRound?.(game.round + 1)
        paint(TICK_COUNT - game.tick + 1)
      }
      const fraction = elapsed - (game.tick - 1)
      if (finished && fraction >= CHANGE) {
        stop()
        onBreak(game.commands.subarray(0, game.tick), input.type, finished)
        return
      }
      poseWrite(pose, game, fraction, input.elevation)
      present()
      if (done) return
      frame = window.requestAnimationFrame(run)
    },
    expire = () => {
      paint(0)
      stop()
      onExpire()
    },
    setActive = (next) => {
      if (active === next || done) return
      active = next
      if (active) {
        dirty = true
        frame = window.requestAnimationFrame(run)
      } else pause()
    },
    // Keep the canvas, GPU pipeline and controls for the next ticket.
    play = (field, finish, timeout) => {
      if (
        !present ||
        !(field instanceof Uint8Array) ||
        field.length !== FIELD_SIZE
      )
        throw new Error('Invalid flight setup')
      stop()
      finished = 0
      onBreak = finish
      onExpire = timeout
      game = motion(seedRead(field))
      onRound?.(game.round + 1)
      done = false
      active = true
      panel.inert = false
      dirty = true
      input.reset()
      paint(TICK_COUNT)
      pose.vertices = verticesRead(field)
      start = performance.now()
      alarm = setTimeout(expire, BOARD_MS)
      run(start)
      return start
    },
    drop = $unRoot(panel, [
      () => {
        unmount?.()
        pending?.reject(new DOMException('Closed', 'AbortError'))
      },
      un,
      input.drop,
      stop
    ])
  return { scene: root, prepare, play, stop, setActive, drop }
}
