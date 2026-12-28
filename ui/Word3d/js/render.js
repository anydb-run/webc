import { canvasSize, dirtySync, pixelScale } from '../../wgpu/gpu.js'
import solid from '../../wgpu/solid.js'
import {
  DUST,
  DIRECTION,
  FILL,
  LAYER,
  HATCH,
  GAP,
  SPACER,
  SHAPE,
  themeApply
} from '../../wgpu/draft/letter.js'
import mesh from './mesh.js'
import outline from './outline.js'
import code from './shader.wgsl.js'

const IDLE_DROP = 60,
  DUST_COUNT = 8

export default async (device, canvas, params, source, theme) => {
  const [path, box, depth, palette] = outline(source),
    [, , width, height] = box,
    [data, index_li, contours] = mesh(path, box),
    count = index_li.length,
    encode = (pass) => {
      const paper = params[HATCH] && (params[FILL] < 1 || params[LAYER]),
        spacer = params[GAP] > 0 && params[SPACER] > 0,
        face = params[FILL] > 0
      // Contiguous instances run back to front. Skip invisible layers.
      if (paper && spacer && face) pass.drawIndexed(count, 3)
      else if (paper && spacer) pass.drawIndexed(count, 2)
      else {
        if (paper) pass.drawIndexed(count, 1)
        if (spacer) pass.drawIndexed(count, 1, 0, 0, 1)
        if (face) pass.drawIndexed(count, 1, 0, 0, 2)
      }
      if (params[DUST]) pass.draw(4, DUST_COUNT, 0, 3)
    },
    [submit, stop, drop] = await solid(
      device,
      canvas,
      code,
      data,
      index_li,
      params,
      encode
    ),
    last = new Float32Array(SHAPE)
  let still = 0
  const resize = (mark) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return false
      canvasSize(canvas, device, rect.width, rect.height, pixelScale(1.5, 3))
      params[DIRECTION] =
        rect.left + rect.width / 2 > mark.left + mark.width / 2 ? 1 : -1
      return true
    },
    draw = (force) => {
      // A wire-only frame needs a single clear when the liquid drains.
      const wire = !params[FILL] && !params[HATCH] && !params[SPACER]
      if (!force && wire && !last[FILL] && !last[HATCH] && !last[SPACER]) return
      if (dirtySync(last, params, 0, SHAPE)) force = true
      if (force) {
        still = 0
        submit()
        if (wire) drop()
        return
      }
      // Reclaim MSAA/depth VRAM once the wordmark has rested for ~1s.
      if (++still === IDLE_DROP) drop()
    }
  // Match the CSS overscan and keep the SVG's viewBox at rest.
  params.set([width / height, depth / height, 2 / 1.12, -2 / 2.22], SHAPE)
  themeApply(params, palette, theme)
  return [resize, draw, stop, drop, contours, box]
}
