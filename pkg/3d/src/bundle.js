import { mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import pack from './pack.js'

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
  // Bun bundler plugin that minifies *.wgsl.js default exports in place.
  wgslPackPlugin = (minify_fn = pack) => ({
    name: 'webc-3d-pack',
    setup(build) {
      build.onLoad({ filter: /\.wgsl\.js$/ }, async (args) => {
        const { default: source, ...rest } = await import(
            args.path + '?t=' + Date.now()
          ),
          line_li = ['export default ' + JSON.stringify(minify_fn(source))]
        for (const [key, val] of Object.entries(rest)) {
          line_li.push('export const ' + key + ' = ' + JSON.stringify(val))
        }
        return {
          contents: line_li.join('\n'),
          loader: 'js'
        }
      })
    }
  }),
  // Bundle an inline browser entry importing a 3D asset bench.js with optional WGSL packing.
  assetBundle = async (code, packed = true, minify = false) => {
    using work = mkdtempDisposableSync(join(tmpdir(), 'webc-3d-bundle-'))
    const entry = join(work.path, 'entry.js')
    writeFileSync(entry, code)
    const built = await Bun.build({
      entrypoints: [entry],
      target: 'browser',
      minify,
      plugins: packed ? [wgslPackPlugin(pack)] : []
    })
    if (!built.success) {
      throw new Error('Bundle failed: ' + built.logs.map(String).join('\n'))
    }
    return await built.outputs[0].text()
  }
