import { join, resolve } from 'node:path'
import {
  assetBundle,
  assetEntry,
  STAGE_CSS_JS,
  STAGE_STYLE
} from '../bundle.js'

// Serve an interactive WebGPU preview page for a 3D asset with bench.js.
export default async (asset_dir, port = 3200) => {
  const dir = resolve(asset_dir),
    spec_file = join(dir, 'bench.js'),
    js = await assetBundle(
      `
${await assetEntry(spec_file)}
const wrap = document.getElementById('host'),
  canvas = wrap.firstElementChild,
  hud = document.getElementById('hud'),
  bg = document.getElementById('bg')
${STAGE_CSS_JS}
let dark = false
bg.onclick = () => {
  dark = !dark
  document.body.dataset.theme = dark ? 'dark' : 'light'
  bg.textContent = dark ? '浅色背景' : '深色背景'
}
let active = true, frame, device, ctrl, stop
const drop = () => {
  if (!active) return
  active = false
  cancelAnimationFrame(frame)
  ctrl?.stop?.()
  stop?.()
  device?.destroy()
}
window.addEventListener('pagehide', drop, { once:true })
const main = async () => {
  const adapter = await navigator.gpu?.requestAdapter()
  if (!active) return
  if (!adapter) { hud.textContent = 'WebGPU 不可用'; return }
  device = await adapter.requestDevice()
  if (!active) return device.destroy()
  const pose = makePose()
  const result = await spec.render(device, canvas, pose)
  const draw = result[0]
  stop = result[1]
  if (!active) return stop?.()
  ctrl = spec.play?.(wrap, pose)
  if (!ctrl && spec.phases?.length) spec.apply(pose, spec.phases[0])
  wrap.classList.add('Ready')
  let last = performance.now(), fps = 60
  const tick = (now) => {
    if (!active) return
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000))
    last = now
    if (dt > 0) fps = fps * 0.9 + (1 / dt) * 0.1
    if (ctrl?.step(dt) !== false) draw(false)
    hud.textContent = (spec.name || '3D') + ' · ' + Math.round(fps) + ' FPS · ' + canvas.width + '×' + canvas.height
    frame = requestAnimationFrame(tick)
  }
  draw(true)
  frame = requestAnimationFrame(tick)
}
try { await main() } catch (err) {
  if (active) {
    drop()
    hud.textContent = err.message
    console.error(err)
  }
}
`,
      true,
      true
    ),
    html =
      '<!doctype html><html lang="zh"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WebC 3D Preview</title><style>:root{--bg:#f8fafc;--fg:#0f172a;--btn:#e2e8f0}[data-theme=dark]{--bg:#0b1020;--fg:#e2e8f0;--btn:#1e293b}html,body{margin:0;height:100%;display:grid;place-items:center;background:var(--bg);color:var(--fg);font:14px/1.5 system-ui,sans-serif;overflow:hidden}main{display:grid;justify-items:center;gap:28px}#host{border:0;background:none;padding:0;cursor:pointer}' +
      STAGE_STYLE +
      '.bar{display:flex;align-items:center;gap:12px}button#bg{padding:6px 14px;border:1px solid #64748b44;border-radius:8px;background:var(--btn);color:var(--fg);cursor:pointer}</style></head><body><main><button id="host" type="button"><canvas></canvas></button><div class="bar"><span id="hud">加载中…</span><button id="bg" type="button">深色背景</button></div></main><script type="module">' +
      js.replaceAll('</script', '<\\/script') +
      '</script></body></html>',
    srv = Bun.serve({
      port,
      hostname: '127.0.0.1',
      fetch: () =>
        new Response(html, { headers: { 'content-type': 'text/html' } })
    })
  console.log('webc-3d preview: http://127.0.0.1:' + srv.port)
  return srv
}
