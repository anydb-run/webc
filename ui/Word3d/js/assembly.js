import { progress } from '../../ease/_.js'
import {
  FILL,
  FORM,
  FRAME,
  HATCH,
  LAYER,
  GAP,
  SPACER
} from '../../wgpu/draft/letter.js'
import { OUTLINE } from './timing.js'

// Keep the spacer and the cover on separate tracks in both directions.
export const stack = (out, gap, spacer, layer, frame, fill) => {
  out[GAP] = gap
  out[SPACER] = spacer
  out[LAYER] = layer
  out[FRAME] = frame
  out[FILL] = fill
}

export default (out, time, paper, written = 1) => {
  out[HATCH] = paper
  out[FORM] = progress(time, OUTLINE, written)
  return out[FORM]
}
