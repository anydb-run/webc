import { DRAFT, END, IMPACT, LAND, TURN } from './js/timing.js'
import { $on, $un } from '../dom/_.js'
import pointer from './js/pointer.js'
import motion from './js/motion.js'
import { poseMake } from './js/pose.js'
import render from './js/render.js'
import mesh from './js/mesh.js'

export default {
  name: 'Logo3d',
  cssSize: 207,
  canvasInset: 12.5,
  shader: './js/shader.wgsl.js',
  poseMake,
  render,
  mesh,
  phases: [
    { name: 'outline', t: DRAFT * 0.22 },
    { name: 'hatch', t: DRAFT * 0.34 },
    { name: 'extrude', t: DRAFT * 0.48 },
    { name: 'spacer', t: DRAFT * 0.66 },
    { name: 'liquid', t: DRAFT * 0.82 },
    { name: 'entry_flight', t: DRAFT + 0.45 },
    { name: 'impact', t: DRAFT + IMPACT + 0.04 },
    { name: 'settle', t: DRAFT + LAND + TURN },
    { name: 'idle', t: END },
    { name: 'idle_dark', t: END, bg: '#0b1020' }
  ],
  apply: (pose, ph) => {
    pose.fill(0)
    const [step] = motion(pose),
      n = Math.max(1, Math.ceil(ph.t / 0.05))
    for (let i = 0; i < n; ++i) step(ph.t / n, false)
  },
  play: (host, pose) => {
    const [step, aim, replay] = motion(pose),
      [locate, pointStop] = pointer(host, aim, () => {})
    return {
      step: (dt) => {
        locate(false)
        step(dt, false)
      },
      stop: $un([pointStop, $on(host, 'tap', replay)])
    }
  }
}
