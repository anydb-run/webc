import { DEPTH, INDEX_FORMAT, OVER, SAMPLES, STRIDE } from './gpu.js'

const make = async (
  device,
  format,
  module,
  count,
  vertex,
  ps,
  primitive,
  entry_li,
  depth,
  blend = { color: OVER, alpha: OVER }
) => {
  const pipeline = await device.createRenderPipelineAsync({
      layout: 'auto',
      vertex,
      primitive,
      fragment: {
        module,
        entryPoint: ps,
        targets: [{ format, blend }]
      },
      depthStencil: depth,
      multisample: { count }
    }),
    bind = (entries) =>
      device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries
      })
  let group = entry_li && bind(entry_li)
  return (pass, entries) => {
    if (entries) group = bind(entries)
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, group)
  }
}

export const ADDITIVE = {
    color: { srcFactor: 'one', dstFactor: 'one' },
    alpha: { srcFactor: 'zero', dstFactor: 'one' }
  },
  solidPipeline = (
    device,
    format,
    module,
    entry_li,
    vs = 'vertex',
    ps = 'fragment'
  ) =>
    make(
      device,
      format,
      module,
      SAMPLES,
      {
        module,
        entryPoint: vs,
        buffers: [
          {
            arrayStride: STRIDE,
            attributes: [{ shaderLocation: 0, offset: 0, format: 'sint16x4' }]
          }
        ]
      },
      ps,
      { topology: 'triangle-strip', stripIndexFormat: INDEX_FORMAT },
      entry_li,
      { format: DEPTH, depthWriteEnabled: true, depthCompare: 'less' }
    ),
  flatPipeline = (
    device,
    format,
    module,
    entry_li,
    vs = 'flatVertex',
    ps = 'flatFragment'
  ) =>
    make(
      device,
      format,
      module,
      1,
      { module, entryPoint: vs },
      ps,
      { topology: 'triangle-strip' },
      entry_li
    ),
  // Single-sample triangle-strip pipeline for particle fields and full-screen quads.
  quadPipeline = (
    device,
    format,
    module,
    entry_li,
    blend = { color: OVER, alpha: OVER },
    vs = 'vertex',
    ps = 'fragment',
    depth
  ) =>
    make(
      device,
      format,
      module,
      1,
      { module, entryPoint: vs },
      ps,
      { topology: 'triangle-strip' },
      entry_li,
      depth,
      blend
    )
