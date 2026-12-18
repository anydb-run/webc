import mesh, { DENSITY } from './mesh.js'
import { SPAN, TAIL, UNIFORM_SIZE } from './motion.js'
import stage from './stage.js'
import code, { TRAIL_COUNT } from './shader.js'

const SAMPLES = 4,
  DEPTH = 'depth16unorm',
  OVER = { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
  pipelineMake = (device, format) => {
    const module = device.createShaderModule({ code })
    return device.createRenderPipelineAsync({
      layout: 'auto',
      vertex: {
        module,
        buffers: [
          {
            arrayStride: 8,
            attributes: [{ shaderLocation: 0, offset: 0, format: 'sint16x4' }]
          }
        ]
      },
      primitive: { topology: 'triangle-strip', stripIndexFormat: 'uint16' },
      fragment: {
        module,
        targets: [{ format, blend: { color: OVER, alpha: OVER } }]
      },
      depthStencil: {
        format: DEPTH,
        depthWriteEnabled: true,
        depthCompare: 'less'
      },
      multisample: { count: SAMPLES }
    })
  },
  // Multisample attachments live until the next size change.
  targetMake = (device, context, format) => {
    let color, depth
    const { canvas } = context,
      replace = (old, target, format) => {
        old?.destroy()
        const texture = device.createTexture({
          format,
          size: [canvas.width, canvas.height],
          sampleCount: SAMPLES,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        })
        target.view = texture.createView()
        return texture
      },
      output = { loadOp: 'clear', storeOp: 'discard' },
      stencil = {
        depthClearValue: 1,
        depthLoadOp: 'clear',
        depthStoreOp: 'discard'
      },
      descriptor = {
        colorAttachments: [output],
        depthStencilAttachment: stencil
      },
      begin = (encoder) => {
        output.resolveTarget = context.getCurrentTexture().createView()
        return encoder.beginRenderPass(descriptor)
      },
      resize = (unit, height) => {
        const scale = Math.min(
            DENSITY,
            unit * Math.max(1.5, devicePixelRatio),
            device.limits.maxTextureDimension2D / height
          ),
          w = Math.round(SPAN * scale),
          h = Math.round(height * scale)
        if (color && canvas.width === w && canvas.height === h) return
        canvas.width = w
        canvas.height = h
        color = replace(color, output, format)
        depth = replace(depth, stencil, DEPTH)
      }
    return [resize, begin]
  }

export default async (device, canvas, pose) => {
  const context = canvas.getContext('webgpu'),
    format = navigator.gpu.getPreferredCanvasFormat(),
    pipeline = await pipelineMake(device, format),
    { queue } = device,
    { VERTEX, INDEX, UNIFORM, COPY_DST } = GPUBufferUsage,
    bufferMake = (data, usage) => {
      const buffer = device.createBuffer({
        size: data.byteLength,
        usage: usage | COPY_DST
      })
      if (usage !== UNIFORM) queue.writeBuffer(buffer, 0, data)
      return buffer
    },
    [data, index_li, split, front] = mesh(),
    vertex = bufferMake(data, VERTEX),
    index = bufferMake(index_li, INDEX),
    wing_count = index_li.length - split,
    params = pose.subarray(0, UNIFORM_SIZE),
    uniform = bufferMake(params, UNIFORM),
    group = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [{ binding: 0, resource: { buffer: uniform } }]
    }),
    [resize, begin] = targetMake(device, context, format),
    prepare = stage(canvas, pose, resize),
    draw = (force) => {
      prepare(force)
      queue.writeBuffer(uniform, 0, params)
      const encoder = device.createCommandEncoder(),
        pass = begin(encoder)
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, group)
      pass.setVertexBuffer(0, vertex)
      pass.setIndexBuffer(index, 'uint16')
      pass.drawIndexed(split)
      pass.drawIndexed(wing_count, 2, split)
      // Opaque surfaces reject occluded trail fragments before shading.
      if (pose[TAIL]) pass.drawIndexed(front, TRAIL_COUNT, 0, 0, 1)
      pass.end()
      queue.submit([encoder.finish()])
    }

  context.configure({ device, format, alphaMode: 'premultiplied' })
  return [draw, () => context.unconfigure()]
}
