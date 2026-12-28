import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DEFAULT_SIZE, MOBILE_MAX } from '../const.js'
import pageWait from './pageWait.js'
import { procKill } from './proc.js'

const CHROME_CAND_LI = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    'google-chrome',
    'chromium',
    'chromium-browser'
  ],
  chromeFind = () => {
    for (const cand of CHROME_CAND_LI) {
      if (cand.startsWith('/')) {
        if (existsSync(cand)) return cand
      } else {
        const found = Bun.which(cand)
        if (found) return found
      }
    }
    throw new Error('Chrome or Chromium binary not found for WebGPU checks')
  },
  tabsWait = async (port, proc) => {
    for (let i = 0; i < 40; ++i) {
      if (proc.exitCode !== null || proc.signalCode !== null)
        throw new Error('Chrome exited before CDP was ready on port ' + port)
      try {
        const res = await fetch('http://127.0.0.1:' + port + '/json/list')
        if (res.ok) {
          const tab_li = await res.json()
          if (tab_li.length) return tab_li[0]
        }
      } catch {}
      await Bun.sleep(150)
    }
    throw new Error('Chrome CDP timeout on port ' + port)
  }

// Launch headless Chrome with WebGPU enabled and return [evalAsync, capturePng, waitReady, close, nav].
export const chromeOpen = async (url, opt_li = []) => {
  await using stack = new AsyncDisposableStack()
  const [width = DEFAULT_SIZE[0], height = DEFAULT_SIZE[1]] = opt_li,
    bin = chromeFind(),
    port = 9340 + Math.floor(Math.random() * 200),
    user_dir = await mkdtemp(join(tmpdir(), 'webc-3d-chrome-'))
  // LIFO disposal order: close WebSocket -> kill Chrome -> remove profile dir.
  stack.defer(() => rm(user_dir, { recursive: true, force: true }))
  const proc = spawn(
    bin,
    [
      '--headless=new',
      '--remote-debugging-port=' + port,
      '--enable-gpu',
      '--use-angle=metal',
      '--enable-unsafe-webgpu',
      '--ignore-gpu-blocklist',
      '--window-size=' + width + ',' + height,
      '--no-first-run',
      '--disable-gpu-vsync',
      '--enable-precise-memory-info',
      '--user-data-dir=' + user_dir,
      'about:blank'
    ],
    { stdio: 'ignore' }
  )
  stack.defer(() => procKill(proc))
  const tab = await tabsWait(port, proc),
    ws = new WebSocket(tab.webSocketDebuggerUrl),
    pending = new Map()
  let seq = 0,
    closed = false
  const failAll = (err) => {
    if (closed) return
    closed = true
    for (const [, rej, timer] of pending.values()) {
      clearTimeout(timer)
      rej(err)
    }
    pending.clear()
  }
  stack.defer(() => {
    failAll(new Error('Chrome CDP closed'))
    try {
      ws.close()
    } catch {}
  })
  await new Promise((res, rej) => {
    ws.addEventListener('open', res, { once: true })
    ws.addEventListener('error', rej, { once: true })
  })
  ws.addEventListener('message', (evt) => {
    const msg = JSON.parse(evt.data),
      entry = pending.get(msg.id)
    if (!entry) return
    pending.delete(msg.id)
    const [res, rej, timer] = entry
    clearTimeout(timer)
    if (msg.error) rej(new Error(JSON.stringify(msg.error)))
    else res(msg.result)
  })
  ws.addEventListener('close', () => failAll(new Error('Chrome CDP closed')))
  ws.addEventListener('error', () => failAll(new Error('Chrome CDP error')))
  const call = (method, params = {}) =>
      new Promise((res, rej) => {
        if (closed) {
          rej(new Error('Chrome CDP closed'))
          return
        }
        const id = ++seq,
          timer = setTimeout(() => {
            pending.delete(id)
            rej(new Error('Chrome CDP timeout: ' + method))
          }, 35000)
        pending.set(id, [res, rej, timer])
        try {
          ws.send(JSON.stringify({ id, method, params }))
        } catch (err) {
          pending.delete(id)
          clearTimeout(timer)
          rej(err)
        }
      }),
    evalAsync = async (expression) => {
      const res = await call('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true
      })
      if (res.exceptionDetails) {
        throw new Error(
          'WebGPU page exception: ' +
            JSON.stringify(res.exceptionDetails, null, 2)
        )
      }
      return res.result?.value
    },
    capturePng = async () => {
      const shot = await call('Page.captureScreenshot', { format: 'png' })
      return Buffer.from(shot.data, 'base64')
    },
    waitReady = pageWait(evalAsync),
    goto = async (next_url) => {
      const { errorText } = await call('Page.navigate', { url: next_url })
      if (errorText) throw Error(errorText)
      await waitReady(
        'location.href === ' +
          JSON.stringify(next_url) +
          ' && document.readyState === "complete"'
      )
    },
    resize = async (w, h) => {
      await call('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: h,
        deviceScaleFactor: 2,
        mobile: w <= MOBILE_MAX
      })
    }
  // Window bounds include browser chrome. Set the CSS viewport before first paint.
  await call('Page.bringToFront')
  await resize(width, height)
  await goto(url)
  const owned = stack.move()
  return [
    evalAsync,
    capturePng,
    waitReady,
    () => owned.disposeAsync(),
    [goto, resize]
  ]
}
