import {
  bufferMake,
  canvasSize,
  contextInit,
  DEPTH,
  frameMake,
  pixelScale
} from '../../wgpu/gpu.js'
import { quadPipeline } from '../../wgpu/pipeline.js'
import scopeMake from '../../wgpu/scope.js'
import targetMake, { flatTarget } from '../../wgpu/target.js'
import { COUNT, FIELD_SIZE, SEED_SIZE, POINT_COUNT } from './rule.js'
import { HINT_INSTANCES } from './hint.js'
import code from './shader.wgsl.js'

export default async (device, canvas, pose, hint) => {
  const [context, format, unconfigure] = contextInit(device, canvas),
    [begin, drop] = targetMake(device, context, format, 1),
    [own, , stop, guard] = scopeMake(),
    { queue } = device
  own(unconfigure)
  own(drop)
  return guard(async () => {
    let uploaded
    const begin_hint = hint && flatTarget(device, hint, own)[0],
      [scene, submit] = frameMake(device, pose.uniform, own),
      vertices = own(
        bufferMake(device, FIELD_SIZE - SEED_SIZE, GPUBufferUsage.STORAGE)
      ),
      module = device.createShaderModule({ code }),
      binding_li = [scene, { binding: 1, resource: { buffer: vertices } }],
      particle = (vs, ps, depth) =>
        quadPipeline(device, format, module, binding_li, false, vs, ps, depth),
      [bind, cloud, legend] = await Promise.all([
        quadPipeline(
          device,
          format,
          module,
          [scene],
          false,
          'vertex',
          'fragment',
          { format: DEPTH, depthWriteEnabled: false, depthCompare: 'always' }
        ),
        particle('cloudVertex', 'sparkFragment', {
          format: DEPTH,
          depthWriteEnabled: true,
          depthCompare: 'less'
        }),
        hint && particle('hintVertex', 'hintFragment')
      ]),
      draw = (resize) => {
        if (resize) {
          // Modal transforms affect the screen rectangle, not the layout size.
          const { clientWidth: width, clientHeight: height } = canvas
          if (!width || !height) return false
          if (hint) {
            const size = hint.clientWidth
            if (!size) return false
            canvasSize(hint, device, size, size, 3)
          }
          canvasSize(canvas, device, width, height, pixelScale(1, 1.5))
        }
        if (pose.vertices !== uploaded) {
          queue.writeBuffer(vertices, 0, pose.vertices)
          uploaded = pose.vertices
        }
        const encoder = device.createCommandEncoder(),
          pass = begin(encoder)
        bind(pass)
        pass.draw(4)
        cloud(pass)
        pass.draw(4, COUNT * POINT_COUNT)
        pass.end()
        if (legend) {
          const tip = begin_hint(encoder)
          legend(tip)
          tip.draw(4, HINT_INSTANCES)
          tip.end()
        }
        submit(encoder)
      }
    return [draw, stop, drop]
  })
}
