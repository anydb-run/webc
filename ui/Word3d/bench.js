import svg from '../Logo3d/res/wordmark.svg' with { type: 'text' }
import { $on } from '../dom/_.js'
import {
  CLOCK,
  DENSITY,
  DEPTH,
  DIRECTION,
  ENERGY,
  FOCUS,
  FORM,
  STRENGTH,
  DUST,
  PULL,
  HATCH,
  FRAME,
  LAYER,
  SPACER,
  GAP,
  FILL,
  SWEEP,
  YAW
} from '../wgpu/draft/letter.js'
import asset from './asset.js'
import motion from '../Logo3d/js/motion.js'
import { poseMake as markMake } from '../Logo3d/js/pose.js'
import { END } from '../Logo3d/js/timing.js'
import track from '../Logo3d/js/word.js'

export default {
  ...asset(svg, '#e3121c'),
  name: 'Word3d',
  shader: './js/shader.wgsl.js',
  phases: [
    { name: 'hatching', t: 0, hatch: 0.58, fill: 0 },
    { name: 'spacer', frame: 0.6, face: 0, spacer: 0.48, fill: 0 },
    { name: 'face', t: 0, frame: 1, face: 0.56, fill: 0 },
    { name: 'handwriting', t: 0.32, form: 0.32, fill: 0 },
    { name: 'idle', t: 0 },
    { name: 'rise', t: 0.1, frame: 1, fill: 0 },
    { name: 'injection', t: 0.42, frame: 1, fill: 0.5 },
    { name: 'layer', t: 1, frame: 1, fill: 1, layer: 1, yaw: 0.09 },
    { name: 'docking', t: 1, frame: 1, fill: 1, layer: 0.5 },
    { name: 'gravity', t: 1, pull: 1 },
    { name: 'blueprint', t: 0.26, fill: 0 },
    { name: 'hover', t: 1, yaw: 0.09 },
    { name: 'return', t: 0.32, reverse: true },
    { name: 'settled', t: 1, density: 1 }
  ],
  apply: (pose, ph) => {
    pose[CLOCK] = 0
    pose[YAW] = ph.yaw ?? 0
    pose[HATCH] = ph.hatch ?? +!!ph.frame
    pose[SPACER] = ph.spacer ?? +!!ph.frame
    pose[FORM] = ph.form ?? 1
    pose[FILL] = ph.fill ?? 1
    pose[FOCUS] = 0.5
    pose[STRENGTH] = +!!ph.yaw
    pose[DUST] = pose[PULL] = ph.pull ?? 0
    pose[DEPTH] = ph.frame ?? 0
    pose[SWEEP] = ph.t
    pose[ENERGY] = 1
    pose[FRAME] = ph.frame ?? 0
    pose[LAYER] = ph.layer ?? pose[FRAME]
    pose[GAP] = pose[LAYER]
    pose[DENSITY] = ph.density ?? 0
    pose[DIRECTION] = ph.reverse ? -1 : 1
  },
  step: (pose, ph, dt) => {
    if (ph.pull) pose[CLOCK] += dt
    if (ph.t > 0 && ph.t < 1) pose[SWEEP] += dt * 0.38 * pose[DIRECTION]
  },
  play: (host, pose) => {
    const mark = markMake(),
      [step, , replay] = motion(mark, END),
      update = (dt) => {
        step(dt, false)
        track(pose, mark)
      }
    update(0)
    return { step: update, stop: $on(host, 'tap', replay) }
  }
}
