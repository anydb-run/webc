import { meshCheck } from '../mesh.js'
import { join, resolve } from 'node:path'
import write from '@3-/write'
import pack from '../pack.js'
import { assetBundle, assetEntry, STAGE_GPU_JS } from '../bundle.js'
import stage from '../stage.js'
import { sizeMeasure } from '../size.js'

const buildAssetBundle = async (spec_file, mode) =>
  assetBundle(
    `
${await assetEntry(spec_file)}
const stats = (arr) => {
  const s = [...arr].sort((a, b) => a - b)
  const avg = s.reduce((a, b) => a + b, 0) / s.length
  return {
    avg: +avg.toFixed(2),
    p50: +s[Math.floor(s.length * 0.5)].toFixed(2),
    p95: +s[Math.floor(s.length * 0.95)].toFixed(2),
    p99: +s[Math.floor(s.length * 0.99)].toFixed(2)
  }
}
window.runBench = async (dpr, frames) => {
  const canvas = document.getElementById('c')
  const wrap = document.getElementById('wrap')
  ${STAGE_GPU_JS}
  let stop
  try {
    const t0 = performance.now()
    const result = await spec.render(device, canvas, pose)
    const draw = result[0]
    stop = result[1]
    const init_ms = +(performance.now() - t0).toFixed(2)
    const phases = []
    for (const ph of spec.phases) {
      spec.apply(pose, ph)
      for (let i = 0; i < 6; ++i) {
        spec.step?.(pose, ph, 1 / 60)
        draw(i === 0)
      }
      await device.queue.onSubmittedWorkDone()
      const cpu_li = [], wall_li = []
      for (let i = 0; i < frames; ++i) {
        const c0 = performance.now()
        spec.step?.(pose, ph, 1 / 60)
        draw(false)
        cpu_li.push((performance.now() - c0) * 1000)
        const w0 = performance.now()
        await device.queue.onSubmittedWorkDone()
        wall_li.push((performance.now() - w0) * 1000)
      }
      phases.push({ name: ph.name, cpu_us: stats(cpu_li), gpu_wait_us: stats(wall_li) })
    }
    return { dpr, canvas: [canvas.width, canvas.height], init_ms, errors: err_li, phases }
  } finally {
    stop?.()
    device.destroy()
  }
}
window.__ready = true
`,
    mode === 'packed'
  )

// Run WebGPU timing and size benchmark for a 3D asset containing bench.js.
export default async (asset_dir, opt = {}) => {
  const dir = resolve(asset_dir),
    spec_file = join(dir, 'bench.js'),
    { default: spec } = await import(spec_file),
    mode = opt.dev ? 'dev' : 'packed',
    frames = opt.frames ?? 30,
    dpr_li = opt.dpr
      ? String(opt.dpr)
          .split(',')
          .map((n) => Number(n.trim()))
          .filter(Boolean)
      : [2, 3],
    shader_size = spec.shader
      ? await (async () => {
          const { default: src } = await import(resolve(dir, spec.shader))
          return {
            expanded: await sizeMeasure(src),
            packed: await sizeMeasure(pack(src))
          }
        })()
      : null,
    mesh_info = { ...(spec.mesh && meshCheck(spec)), ...spec.stats?.() },
    bundle = await buildAssetBundle(spec_file, mode),
    browser = opt.browser || 'chrome'
  return stage(
    browser,
    bundle,
    async (evalAsync) => {
      const profiles = []
      for (const dpr of dpr_li) {
        profiles.push(await evalAsync(`window.runBench(${dpr}, ${frames})`))
      }
      const report = {
        name: spec.name ?? dir,
        browser,
        mode,
        shader: shader_size,
        assets: mesh_info,
        profiles
      }
      if (opt.out)
        write(resolve(opt.out), JSON.stringify(report, null, 2) + '\n')
      return report
    },
    opt.session
  )
}
