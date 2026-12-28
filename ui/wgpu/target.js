import { attachMake, contextInit, DEPTH, SAMPLES } from './gpu.js'

const CLEAR = 'clear',
  DISCARD = 'discard'

// A 2D-only canvas never needs a depth target or resize bookkeeping.
export const flatTarget = (device, canvas, own) => {
  const [context, format, detach] = contextInit(device, canvas),
    color = { loadOp: CLEAR, storeOp: 'store' },
    desc = { colorAttachments: [color] },
    begin = (encoder) => {
      color.view = context.getCurrentTexture().createView()
      return encoder.beginRenderPass(desc)
    }
  own(detach)
  return [begin, format]
}

// Single-sample depth renders directly to the canvas. MSAA also needs a color attachment.
export default (device, context, format, samples = SAMPLES) => {
  let color_tex, depth_tex
  const { canvas } = context,
    direct = { loadOp: CLEAR, storeOp: 'store' },
    flat_desc = { colorAttachments: [direct] },
    color = { loadOp: CLEAR, storeOp: DISCARD },
    depth = { depthClearValue: 1, depthLoadOp: CLEAR, depthStoreOp: DISCARD },
    solid_desc = {
      colorAttachments: [samples === 1 ? direct : color],
      depthStencilAttachment: depth
    },
    drop = () => {
      direct.view = color.resolveTarget = undefined
      if (!color_tex && !depth_tex) return
      color_tex?.destroy()
      depth_tex?.destroy()
      color_tex = depth_tex = color.view = depth.view = undefined
    },
    begin = (encoder, flat = false) => {
      const tex = context.getCurrentTexture(),
        width = tex.width || canvas.width,
        height = tex.height || canvas.height
      if (
        depth_tex &&
        (flat || depth_tex.width !== width || depth_tex.height !== height)
      )
        drop()
      const view = tex.createView()
      if (flat) {
        direct.view = view
        return encoder.beginRenderPass(flat_desc)
      }
      if (!depth_tex) {
        try {
          if (samples > 1) {
            color_tex = attachMake(device, format, width, height, samples)
            color.view = color_tex.createView()
          }
          depth_tex = attachMake(device, DEPTH, width, height, samples)
          depth.view = depth_tex.createView()
        } catch (err) {
          drop()
          throw err
        }
      }
      if (samples === 1) direct.view = view
      else color.resolveTarget = view
      return encoder.beginRenderPass(solid_desc)
    }
  return [begin, drop]
}
