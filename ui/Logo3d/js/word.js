import { TITLE_DRAW } from './timing.js'
import { progress, ramp } from '../../ease/_.js'
import { DEPTH, ENERGY, PITCH, SWEEP, YAW } from '../../wgpu/draft/letter.js'
import form from '../../Word3d/js/form.js'
import { AGE, KICK, PASS, PITCH as TILT, STRIKE, YAW as TURN } from './pose.js'

const SWEEP_START = -0.06,
  SWEEP_END = 0.84,
  PASS_FADE = 0.16,
  CAPTION_START = 0.06,
  CAPTION_END = 0.35

// Impact drives the short pressure wave after drafting and filling finish together.
export default (out, pose) => {
  const t = pose[STRIKE],
    u = pose[AGE] / TITLE_DRAW
  out[YAW] = pose[TURN] * 0.72
  out[PITCH] = pose[TILT] * 0.65 - 0.043 * pose[KICK]
  out[DEPTH] = 0.25 * pose[KICK]
  out[SWEEP] = progress(t, SWEEP_START, SWEEP_END)
  out[ENERGY] = 0.56 * ramp(pose[PASS], PASS_FADE, 0)
  form(out, u)
  return progress(u, CAPTION_START, CAPTION_END)
}
