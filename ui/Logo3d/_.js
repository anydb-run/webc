import { REST } from './js/timing.js'
import './_.styl'
import { $on, $un } from '../dom/_.js'
import Stage3d from '../Stage3d/_.js'
import loop, { NEXT, SKIP, STOP } from '../wgpu/loop.js'
import pointer from './js/pointer.js'
import motion from './js/motion.js'
import { poseMake, STRIKE } from './js/pose.js'
import render from './js/render.js'
import logo_url from './res/logo.svg'

const animate = (host, pose, draw, hide, connect) => {
  let reduced_on = false,
    wake = () => {}
  const [step, aim, replay] = motion(pose),
    [locate, pointStop, reset] = pointer(host, aim, () => wake()),
    hover = connect?.(() => wake(), aim),
    tick = (dt, reduced, force) => {
      const tracking = hover?.(dt),
        rect = locate(force || pose[STRIKE] < REST),
        moving = step(dt, reduced) || tracking
      if (!draw(force, rect, !moving)) return SKIP
      return moving ? NEXT : STOP
    },
    [loopWake, loopStop] = loop(host, tick, (ready, reduced) => {
      reduced_on = reduced
      if (!ready || reduced) {
        hide?.()
        reset()
      }
    })
  wake = loopWake
  return $un([
    pointStop,
    loopStop,
    $on(host, 'tap', () => {
      if (!reduced_on && replay()) wake()
    })
  ])
}

export default (host, companion) =>
  Stage3d(host, poseMake, render, animate, companion, logo_url)
