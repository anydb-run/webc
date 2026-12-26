import {
  bufferMake,
  contextInit,
  dirtySync,
  linearSampler,
  textureMake
} from '../../wgpu/gpu.js'
import { flatPipeline } from '../../wgpu/pipeline.js'
import scopeMake from '../../wgpu/scope.js'
import targetMake from '../../wgpu/target.js'
import {
  DUST,
  FORM,
  PALETTE,
  SHAPE,
  SWEEP,
  paramsMake
} from '../../wgpu/draft/letter.js'
import mask from './mask.js'
import code from './shader.wgsl.js'

// Copy only live typography channels. Dust and the particle clock never wake text.
export default async (device, el, canvas, pose) => {
  const params = paramsMake(),
    shape = params.subarray(SHAPE, PALETTE),
    [context, format, unconfigure] = contextInit(device, canvas),
    [begin, drop] = targetMake(device, context, format),
    [own, slot, stop, guard] = scopeMake(),
    [texGet, texSet, texDrop] = slot(),
    { queue } = device,
    submit_li = [null]
  let entries
  own(unconfigure)
  own(drop)
  return guard(async () => {
    const bind = await flatPipeline(
        device,
        format,
        device.createShaderModule({ code })
      ),
      sampler = linearSampler(device),
      uniform = own(bufferMake(device, params, GPUBufferUsage.UNIFORM))
    params.set(pose.subarray(PALETTE), PALETTE)
    const resize = () => {
        const data = mask(device, el, canvas, shape)
        if (!data) return false
        const { width, height } = canvas,
          cur = texGet()
        if (width !== cur?.width || height !== cur?.height) {
          const next = texSet(textureMake(device, width, height, data))
          entries = [
            { binding: 0, resource: { buffer: uniform } },
            { binding: 1, resource: next.createView() },
            { binding: 2, resource: sampler }
          ]
        } else {
          queue.writeTexture(
            { texture: cur },
            data,
            { bytesPerRow: 4 * width },
            [width, height]
          )
        }
        return true
      },
      draw = (force, phase = pose[FORM]) => {
        for (let i = SWEEP; i < DUST; ++i) {
          const n = i === FORM ? Math.fround(phase) : pose[i]
          if (params[i] !== n) {
            params[i] = n
            force = true
          }
        }
        // Sync palette lazily so Text3d can initialize in parallel with Word3d.
        if (dirtySync(params, pose, PALETTE, params.length)) force = true
        if (!force) return
        const encoder = device.createCommandEncoder(),
          pass = begin(encoder, true)
        bind(pass, entries)
        entries = undefined
        pass.draw(4)
        pass.end()
        queue.writeBuffer(uniform, 0, params)
        submit_li[0] = encoder.finish()
        queue.submit(submit_li)
      }
    return [resize, draw, stop, texDrop]
  })
}
