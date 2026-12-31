import { canvasSize, dirtySync, pixelScale } from '../../wgpu/gpu.js'
import solid from '../../wgpu/solid.js'
import mesh, { DENSITY } from './mesh.js'
import { FLIGHT_END, IMPACT } from './timing.js'
import {
  FILL,
  REPLAY,
  SPAN,
  SPACER_GAP,
  STRIKE,
  TAIL,
  UNIFORM_SIZE
} from './pose.js'
import stage from './stage.js'
import code, { TRAIL_COUNT } from './shader.wgsl.js'

export default async (device, canvas, pose) => {
  const [data, index_li, split, front] = mesh(),
    wing_count = index_li.length - split,
    params = pose.subarray(0, UNIFORM_SIZE),
    [submit, stop, drop] = await solid(
      device,
      canvas,
      code,
      data,
      index_li,
      params,
      (pass) => {
        if (pose[SPACER_GAP] > 0) pass.drawIndexed(wing_count, 2, split, 0, 2)
        if (pose[FILL] >= 1) pass.drawIndexed(split)
        pass.drawIndexed(wing_count, 2, split)
        // Opaque surfaces reject occluded trail fragments before shading.
        if (pose[TAIL]) pass.drawIndexed(front, TRAIL_COUNT, 0, 0, 1)
      }
    ),
    resize = (unit, height) =>
      canvasSize(
        canvas,
        device,
        SPAN,
        height,
        Math.min(DENSITY, unit * pixelScale(1.5, Infinity))
      ),
    [prepare, reset] = stage(canvas, pose, resize),
    last = new Float32Array(UNIFORM_SIZE).fill(NaN)
  let settled = false
  const draw = (force, rect) => {
    const resting =
      !pose[REPLAY] && pose[FILL] >= 1 && pose[STRIKE] >= FLIGHT_END - IMPACT
    if (resting && settled && !force) {
      if (!dirtySync(last, params)) return
    }
    if (!prepare(force, rect)) return false
    dirtySync(last, params)
    submit()
    if (resting && !settled) drop()
    settled = resting
  }
  return [
    draw,
    () => {
      reset()
      stop()
    },
    drop
  ]
}
