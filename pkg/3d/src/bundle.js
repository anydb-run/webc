import shaderModule from './shader.js'

const shaderPlugin = {
  name: 'webc-3d-pack',
  setup(build) {
    build.onLoad({ filter: /\.wgsl\.js$/ }, async ({ path }) => ({
      contents: shaderModule(await import(path)),
      loader: 'js'
    }))
  }
}

export const STAGE_STYLE =
    '#wrap,#host{position:relative}#wrap canvas,#host canvas{position:absolute;pointer-events:none}#wrap canvas.Flight,#host canvas.Flight{position:fixed;inset:0 auto auto 0;transform-origin:0 0;z-index:101}',
  STAGE_CSS_JS = `
  wrap.style.width = spec.cssSize + 'px'
  wrap.style.height = (spec.cssHeight ?? spec.cssSize) + 'px'
  const inset = spec.canvasInset ?? 0
  canvas.style.inset = (-inset) + '%'
  canvas.style.width = (100 + inset * 2) + '%'
  canvas.style.height = (100 + inset * 2) + '%'
`,
  STAGE_GPU_JS = `
  ${STAGE_CSS_JS}
  Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => dpr })
  const pose = makePose()
  const adapter = await navigator.gpu?.requestAdapter()
  if (!adapter) throw new Error('WebGPU adapter unavailable')
  const device = await adapter.requestDevice()
  const err_li = []
  device.addEventListener('uncapturederror', (e) => err_li.push(e.error?.message || String(e.error)))
`,
  // Fixtures run once in Bun. The browser only receives the sample bytes.
  assetEntry = async (file) => {
    const { default: spec } = await import(file),
      data = await spec.fixture?.(),
      args = data ? 'new Uint8Array([' + data.join(',') + '])' : ''
    return (
      'import spec from ' +
      JSON.stringify(file) +
      '\nconst makePose = () => spec.poseMake(' +
      args +
      ')'
    )
  },
  // Bundle an inline browser entry importing a 3D asset bench.js with optional WGSL packing.
  assetBundle = async (code, packed = true, minify = false) => {
    const built = await Bun.build({
      entrypoints: ['entry.js'],
      files: { 'entry.js': code },
      target: 'browser',
      minify,
      plugins: packed ? [shaderPlugin] : []
    })
    if (!built.success) {
      throw new Error('Bundle failed: ' + built.logs.map(String).join('\n'))
    }
    return await built.outputs[0].text()
  }
