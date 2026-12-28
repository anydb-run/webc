import palette from './demo/palette.js'
import { $div } from '../dom/_.js'
import {
  DIRECTION,
  ENERGY,
  FILL,
  FORM,
  HATCH,
  FRAME,
  LAYER,
  SPACER,
  GAP,
  FOCUS,
  STRENGTH,
  SWEEP,
  paramsMake,
  themeApply
} from '../wgpu/draft/letter.js'
import render from './js/render.js'

export default {
  name: 'Text3d',
  cssSize: 312,
  shader: './js/shader.wgsl.js',
  poseMake: paramsMake,
  phases: [
    { name: 'hatching', t: 0, hatch: 0.58, fill: 0 },
    { name: 'spacer', rise: 0.6, face: 0, spacer: 0.48, fill: 0 },
    { name: 'face', t: 0, rise: 1, face: 0.56, fill: 0 },
    { name: 'writing', form: 0.34 },
    { name: 'outline' },
    { name: 'frame', rise: 1 },
    { name: 'liquid', rise: 1, fill: 0.54 },
    { name: 'layer', rise: 1, fill: 1, layer: 1 },
    { name: 'hover', rise: 1, fill: 1, focus: 1 },
    { name: 'solid', rise: 1, fill: 1 }
  ],
  render: async (device, canvas, pose) => {
    const host = canvas.parentElement,
      el = $div()
    host.style.height = '36px'
    el.style.cssText = 'font:600 24px/36px sans-serif;text-align:center'
    el.textContent = '万物本于一，行于一，归于一'
    host.append(el)
    themeApply(pose, palette)
    const [resize, draw, stop] = await render(device, el, canvas, pose)
    if (!resize()) throw Error('Empty text mask')
    el.remove()
    return [draw, stop]
  },
  apply: (pose, ph) => {
    pose[HATCH] = ph.hatch ?? +!!ph.rise
    pose[SPACER] = ph.spacer ?? +!!ph.rise
    pose[FORM] = ph.form ?? 1
    pose[FRAME] = ph.rise ?? 0
    pose[FILL] = ph.fill ?? 0
    pose[LAYER] = ph.layer ?? (pose[FILL] === 1 ? 0 : pose[FRAME])
    pose[GAP] = pose[LAYER]
    pose[FOCUS] = 0.5
    pose[STRENGTH] = ph.focus ?? 0
    pose[DIRECTION] = -1
    pose[SWEEP] = 0
    pose[ENERGY] = ph.fill === 1 ? 0 : 0.38
  },
  step: (pose, ph, dt) => {
    if (pose[ENERGY]) pose[SWEEP] += dt
  }
}
