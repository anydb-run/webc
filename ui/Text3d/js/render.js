import {
  frameMake,
  dirtySync,
  linearSampler,
  textureMake
} from '../../wgpu/gpu.js'
import { flatPipeline } from '../../wgpu/pipeline.js'
import scopeMake from '../../wgpu/scope.js'
import { flatTarget } from '../../wgpu/target.js'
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
    [own, slot, stop, guard] = scopeMake(),
    [texGet, texSet, texDrop] = slot(),
    { queue } = device
  let entries
  return guard(async () => {
    const [begin, format] = flatTarget(device, canvas, own),
      bind = await flatPipeline(
        device,
        format,
        device.createShaderModule({ code })
      ),
      sampler = linearSampler(device),
      [scene, submit] = frameMake(device, params, own)
    params.set(pose.subarray(PALETTE), PALETTE)
    const resize = () => {
        const data = mask(device, el, canvas, shape)
        if (!data) return false
        const { width, height } = canvas,
          cur = texGet()
        if (width !== cur?.width || height !== cur?.height) {
          const next = texSet(textureMake(device, width, height, data))
          entries = [
            scene,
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
          pass = begin(encoder)
        bind(pass, entries)
        entries = undefined
        pass.draw(4)
        pass.end()
        submit(encoder)
      }
    return [resize, draw, stop, texDrop]
  })
}
