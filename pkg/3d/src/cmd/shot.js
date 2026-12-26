import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { mkdirSync, writeFileSync } from 'node:fs'
import { assetBundle, assetEntry, STAGE_GPU_JS } from '../bundle.js'
import stage from '../stage.js'
import pngDiff from '../pngDiff.js'

// Capture keyframe PNG screenshots for every phase declared in bench.js.
export default async (asset_dir, opt = {}) => {
  const dir = resolve(asset_dir),
    spec_file = join(dir, 'bench.js'),
    out_dir = resolve(opt.out || join(tmpdir(), 'webc-3d-shot')),
    dpr = opt.dpr ?? 2
  mkdirSync(out_dir, { recursive: true })
  const bundle = await assetBundle(
      `
${await assetEntry(spec_file)}
const canvas = document.getElementById('c')
const wrap = document.getElementById('wrap')
window.shotInit = async (dpr) => {
  ${STAGE_GPU_JS}
  window.__ctx = { device }
  const [draw, stop] = await spec.render(device, canvas, pose)
  window.__ctx = { device, pose, draw, stop, errors: err_li }
  if (spec.phases.length) {
    spec.apply(pose, spec.phases[0])
    draw(true)
    await device.queue.onSubmittedWorkDone()
    await new Promise((r) => requestAnimationFrame(r))
  }
  return spec.phases.map((p) => ({ name: p.name, bg: p.bg || '#f8fafc' }))
}
window.shotStop = () => {
  const ctx = window.__ctx
  if (!ctx) return
  window.__ctx = null
  ctx.stop?.()
  ctx.device?.destroy()
}
window.shotPhase = async (name, bg) => {
  const ph = spec.phases.find((p) => p.name === name)
  document.body.style.background = bg
  spec.apply(window.__ctx.pose, ph)
  window.__ctx.draw(true)
  // Let initial canvas resize commit before drawing the captured frame inside rAF.
  await new Promise((r) => requestAnimationFrame(() => { window.__ctx.draw(true); r() }))
  await window.__ctx.device.queue.onSubmittedWorkDone()
  if (document.hidden) throw Error('Hidden Safari or Chrome window at ' + name)
  await new Promise((r) => requestAnimationFrame(r))
  if (window.__ctx.errors.length) throw Error(name + ': ' + window.__ctx.errors.join(', '))
}
window.__ready = true
`,
      !opt.dev
    ),
    browser = opt.browser || 'chrome'
  return stage(
    browser,
    bundle,
    async (evalAsync, capturePng) => {
      const file_li = []
      try {
        const phase_li = await evalAsync(`window.shotInit(${dpr})`)
        // First snapshot attaches WebKit's remote Metal IOSurface so phase 0 isn't blank.
        if (browser === 'webkit') await capturePng()
        for (const ph of phase_li) {
          await evalAsync(
            `window.shotPhase(${JSON.stringify(ph.name)}, ${JSON.stringify(ph.bg)})`
          )
          const png = await capturePng(),
            out = join(out_dir, ph.name + '.png')
          writeFileSync(out, png)
          file_li.push(out)
        }
      } finally {
        await evalAsync('window.shotStop?.()').catch(() => {})
      }
      const diff = opt.diff ? await pngDiff(resolve(opt.diff), out_dir) : null
      return { browser, out_dir, count: file_li.length, file_li, diff }
    },
    opt.session
  )
}
