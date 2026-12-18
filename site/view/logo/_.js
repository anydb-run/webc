import {
  $hub,
  $motionReduce,
  $on,
  $point,
  $toggle,
  $un
} from '../../../ui/dom/_.js'
import motion, { poseMake } from './motion.js'
import render from './render.js'

const animate = (host, pose, draw) => {
  let last = 0,
    frame = 0,
    visible = false
  const [step, aim, replay] = motion(pose),
    reduced = $motionReduce(),
    tick = (now, force) => {
      const dt = last ? Math.max(0, Math.min(0.05, (now - last) / 1000)) : 0,
        moving = step(dt, reduced.matches)
      draw(force)
      last = moving ? now : 0
      frame = 0
      if (moving) wake()
    },
    wake = () => {
      if (!frame && visible && !document.hidden)
        frame = requestAnimationFrame(tick)
    },
    sync = () => {
      cancelAnimationFrame(frame)
      last = frame = 0
      const ready = visible && !document.hidden
      if ($toggle(host, 'Ready', ready)) tick(performance.now(), true)
    },
    observer = new IntersectionObserver((entry_li) => {
      visible = entry_li.at(-1).isIntersecting
      sync()
    }),
    move = (event) => {
      if (reduced.matches) return
      const [x, y] =
        event.type === 'pointerleave' ? [0.5, 0.5] : $point(host, event)
      aim(0.44 * (x - 0.5), 0.44 * (y - 0.5))
      wake()
    }

  observer.observe(host)
  return $un([
    $on(host, 'pointermove', move),
    $on(host, 'pointerleave', move),
    $on(host, 'tap', () => {
      if (!reduced.matches && replay()) wake()
    }),
    $hub(window, 'resize', sync),
    $on(reduced, 'change', sync),
    $hub(document, 'visibilitychange', sync),
    () => {
      visible = false
      observer.disconnect()
      sync()
    }
  ])
}

export default (host) => {
  let active = true,
    device
  const un_li = [],
    un = $un(un_li, () => {
      active = false
      device?.destroy()
    }),
    start = async () => {
      try {
        const adapter = await navigator.gpu?.requestAdapter()
        if (!adapter || !active) return
        device = await adapter.requestDevice()
        if (!active) return device.destroy()
        const pose = poseMake(),
          [draw, stop] = await render(device, host.firstElementChild, pose)
        if (!active) return stop()
        un_li.push(stop, animate(host, pose, draw))
        await device.lost
      } catch {
        // Keep the static mark when the browser cannot initialize WebGPU.
      }
      un()
    }
  void start()
  return un
}
