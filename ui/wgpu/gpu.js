// A cancelled pipeline can resolve after its canvas has been reused.
const owner = /*#__PURE__*/ new WeakMap()

// Shared WebGPU pipeline constants and buffer/attachment helpers.
export const SAMPLES = 4,
  DEPTH = 'depth16unorm',
  INDEX_FORMAT = 'uint16',
  STRIDE = 8,
  OVER = { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
  bufferMake = (device, data, usage) => {
    const allocate = typeof data === 'number',
      buffer = device.createBuffer({
        size: allocate ? data : data.byteLength,
        usage: usage | GPUBufferUsage.COPY_DST
      })
    try {
      if (!allocate) device.queue.writeBuffer(buffer, 0, data)
      return buffer
    } catch (err) {
      buffer.destroy()
      throw err
    }
  },
  // All passes share binding zero and one submission per frame.
  frameMake = (device, params, own) => {
    const buffer = own(
        bufferMake(device, params.byteLength, GPUBufferUsage.UNIFORM)
      ),
      commands = [null],
      submit = (encoder) => {
        commands[0] = encoder.finish()
        device.queue.writeBuffer(buffer, 0, params)
        device.queue.submit(commands)
      }
    return [{ binding: 0, resource: { buffer } }, submit]
  },
  attachMake = (device, format, width, height, count = SAMPLES) =>
    device.createTexture({
      format,
      size: [width, height],
      sampleCount: count,
      usage: GPUTextureUsage.RENDER_ATTACHMENT
    }),
  // Allocate a linear filtering sampler shared across textured pipelines.
  linearSampler = (device) =>
    device.createSampler({ minFilter: 'linear', magFilter: 'linear' }),
  // Allocate a sampled texture and roll it back if the initial upload fails.
  textureMake = (
    device,
    width,
    height,
    data,
    format = 'rgba8unorm',
    bytes_per_row = width * 4
  ) => {
    const size = [width, height],
      texture = device.createTexture({
        size,
        format,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      })
    try {
      device.queue.writeTexture(
        { texture },
        data,
        { bytesPerRow: bytes_per_row },
        size
      )
      return texture
    } catch (err) {
      texture.destroy()
      throw err
    }
  },
  // Shrink a temporary 2D canvas so WebKit frees its backing store promptly.
  canvasRelease = (canvas) => {
    if (!canvas) return
    canvas.width = 0
    canvas.height = 0
  },
  pixelScale = (min = 1.5, max = 3) =>
    Math.min(max, Math.max(min, globalThis.devicePixelRatio || 1)),
  // Sync changed Float32 lanes in place and report whether any value changed.
  dirtySync = (last, next, from = 0, to = next.length) => {
    let dirty = false
    for (let i = from; i < to; ++i) {
      if (last[i] !== next[i]) {
        last[i] = next[i]
        dirty = true
      }
    }
    return dirty
  },
  canvasSize = (canvas, device, w, h, scale, min_size = 1) => {
    const k = Math.min(
        scale,
        device.limits.maxTextureDimension2D / Math.max(w, h)
      ),
      pw = Math.max(min_size, Math.round(w * k)),
      ph = Math.max(min_size, Math.round(h * k))
    if (canvas.width !== pw) canvas.width = pw
    if (canvas.height !== ph) canvas.height = ph
  },
  contextInit = (device, canvas) => {
    const context = canvas.getContext('webgpu'),
      format = navigator.gpu.getPreferredCanvasFormat()
    context.configure({ device, format, alphaMode: 'premultiplied' })
    owner.set(context, device)
    return [
      context,
      format,
      () => {
        if (owner.get(context) !== device) return
        owner.delete(context)
        context.unconfigure()
      }
    ]
  }
