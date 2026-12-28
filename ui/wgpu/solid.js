import { bufferMake, frameMake, contextInit, INDEX_FORMAT } from './gpu.js'
import { solidPipeline } from './pipeline.js'
import scopeMake from './scope.js'
import targetMake from './target.js'

// One indexed mesh packed into a single GPU buffer, one uniform block.
export default async (device, canvas, code, data, index_li, params, encode) => {
  const [context, format, unconfigure] = contextInit(device, canvas),
    { queue } = device,
    { VERTEX, INDEX } = GPUBufferUsage,
    count = index_li.length,
    index_offset = data.byteLength,
    [begin, drop] = targetMake(device, context, format),
    [own, , stop, guard] = scopeMake()
  own(unconfigure)
  own(drop)
  return guard(async () => {
    const geometry = own(
      bufferMake(device, index_offset + index_li.byteLength, VERTEX | INDEX)
    )
    queue.writeBuffer(geometry, 0, data)
    queue.writeBuffer(geometry, index_offset, index_li)
    const [scene, submit] = frameMake(device, params, own),
      bind = await solidPipeline(
        device,
        format,
        device.createShaderModule({ code }),
        [scene]
      ),
      draw = () => {
        const encoder = device.createCommandEncoder(),
          pass = begin(encoder)
        bind(pass)
        pass.setVertexBuffer(0, geometry, 0, index_offset)
        pass.setIndexBuffer(geometry, INDEX_FORMAT, index_offset)
        if (encode) encode(pass)
        else pass.drawIndexed(count)
        pass.end()
        submit(encoder)
      }
    return [draw, stop, drop]
  })
}
