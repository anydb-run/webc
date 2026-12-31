import {
  WRITTEN,
  PAPER_END,
  RISE_MID,
  RISE_END,
  HATCH_START,
  SPACER_START,
  SPACER_END,
  FILL_START,
  FULL
} from './timing.js'
import { progress, ramp } from '../../ease/_.js'
import { DEPTH } from '../../wgpu/draft/letter.js'
import { stackPress } from '../../wgpu/draft/stack.js'
import assembly, { stack } from './assembly.js'

export default (out, time) => {
  const lower = ramp(time, PAPER_END, RISE_MID),
    upper = ramp(time, RISE_MID, RISE_END),
    close_t = progress(time, FULL, 1),
    [c_lower, c_upper, , impact] = stackPress(
      close_t,
      0,
      0.58,
      0.26,
      0.94,
      1,
      1,
      2.2,
      16,
      28
    ),
    low = lower * c_lower,
    up = upper * c_upper
  stack(
    out,
    low,
    progress(time, SPACER_START, SPACER_END),
    (low + up) * 0.5,
    upper,
    progress(time, FILL_START, FULL)
  )
  out[DEPTH] -= 0.32 * impact * (1 - ramp(time, 0.985, 1))
  return assembly(out, time, progress(time, HATCH_START, PAPER_END), WRITTEN)
}
