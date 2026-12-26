import './_.styl'
import {
  $add,
  $attr,
  $div,
  $motionReduce,
  $new,
  $toggle,
  $unRoot
} from '../dom/_.js'
import Stage3d from '../Stage3d/_.js'
import { anglesRead, pointsRead, seedRead } from './js/field.js'
import motion, { TICKS, TICK_MS, TRIGGER } from './js/motion.js'
import render, { poseMake, poseWrite } from './js/render.js'
import view from './js/view.js'
import controls from './js/input.js'

// Simulation and WebGPU share one clock. The DOM remains playable during pipeline startup.
export default (stage, track) => {
  const panel = $div('Captcha3d'),
    root = $div('FlightScene'),
    host = $div('Stage3d FlightSky')
  $attr(host, 'aria-hidden', 'true')
  $add(host, $new('canvas'))
  $add(root, host)
  $add(panel, root)
  $add(stage, panel)
  let active = true,
    done = true,
    game,
    points,
    angles,
    onBreak,
    onExpire,
    start,
    seed,
    frame,
    alarm,
    gpu,
    last,
    dirty = true
  const reduced = $motionReduce(),
    { button, rail, load, paint, un } = view(root, reduced),
    live = () => active && !done,
    input = controls(root, rail, button, live, track),
    animate = (el, pose, draw) => {
      const resize = new ResizeObserver(() => {
        dirty = true
      })
      resize.observe(host)
      gpu = () => {
        pose.points = points
        pose.angles = angles
        poseWrite(pose, game, seed, reduced?.matches)
        const shown = draw(dirty)
        dirty = false
        $toggle(host, 'Ready', shown)
      }
      return () => {
        resize.disconnect()
        gpu = undefined
        $toggle(host, 'Ready', false)
      }
    },
    stop = () => {
      if (done) return
      done = true
      panel.inert = true
      input.release()
      clearTimeout(alarm)
      window.cancelAnimationFrame(frame)
    },
    run = (at) => {
      if (!live()) return
      const tick = Math.floor(Math.max(0, at - start) / TICK_MS)
      if (tick >= TICKS) return expire()
      if (tick >= game.tick) {
        // Do not credit a held beam across missed steps after release.
        const command = input.read()
        if (command < TRIGGER) last &= 127
        let hit
        while (game.tick <= tick) {
          if (game.tick === tick) last = command
          hit = game.step(last)
          if (hit?.hp === 0) break
        }
        paint(game, last)
        gpu?.()
        if (hit?.hp === 0) {
          stop()
          onBreak(game.commands.slice(0, game.tick), input.type(), hit.x, hit.y)
          return
        }
      }
      frame = window.requestAnimationFrame(run)
    },
    expire = () => {
      stop()
      onExpire()
    },
    setActive = (next) => {
      if (active === next || done) return
      active = next
      if (active) frame = window.requestAnimationFrame(run)
      else {
        input.release()
        last &= 127
        window.cancelAnimationFrame(frame)
      }
    },
    // Keep the canvas, GPU pipeline, controls and glyph buffers for the next ticket.
    play = (field, finish, timeout) => {
      stop()
      onBreak = finish
      onExpire = timeout
      const route = seedRead(field)
      seed = Number(route & 65535n) / 256
      game = motion(route)
      done = false
      active = true
      panel.inert = false
      dirty = true
      last = 64
      input.reset()
      points = pointsRead(field)
      angles = anglesRead(field)
      load(points, angles)
      start = performance.now()
      alarm = setTimeout(expire, TICKS * TICK_MS)
      run(start)
    },
    drop = $unRoot(panel, [
      stop,
      un,
      input.drop,
      Stage3d(host, poseMake, render, animate)
    ])
  return { scene: root, play, stop, setActive, drop }
}
