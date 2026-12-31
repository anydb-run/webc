import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DEFAULT_SIZE, MOBILE_MAX } from '../const.js'
import pageWait from './pageWait.js'
import wsConnect from './cdp.js'
import { driverReady, procKill } from './proc.js'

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
  portWait = (proc, timeout_ms = 6000) =>
    new Promise((resolve, reject) => {
      let buf = '',
        done = false
      const finish = (err, port) => {
          if (done) return
          done = true
          clearTimeout(timer)
          proc.stderr.off('data', onData)
          proc.off('exit', onExit)
          proc.stderr.resume()
          if (err) reject(err)
          else resolve(port)
        },
        timer = setTimeout(
          () => finish(new Error('Chrome CDP port timeout: ' + buf)),
          timeout_ms
        ),
        onExit = (code, signal) =>
          finish(
            new Error(
              'Chrome exited before CDP was ready (' + (signal || code) + ')'
            )
          ),
        onData = (chunk) => {
          buf += chunk
          const hit = buf.match(/DevTools listening on ws:\/\/[^\s:]+:(\d+)\//)
          if (hit) finish(null, Number(hit[1]))
        }
      proc.stderr.on('data', onData)
      proc.once('exit', onExit)
    })

// Launch headless Chrome with WebGPU enabled and return [evalAsync, capturePng, waitReady, close, nav].
export const chromeOpen = async (url, opt_li = []) => {
  await using stack = new AsyncDisposableStack()
  const [width = DEFAULT_SIZE[0], height = DEFAULT_SIZE[1]] = opt_li,
    bin = chromeFind(),
    user_dir = await mkdtemp(join(tmpdir(), 'webc-3d-chrome-'))
  // LIFO disposal order: close WebSocket -> kill Chrome -> remove profile dir.
  stack.defer(() => rm(user_dir, { recursive: true, force: true }))
  const proc = spawn(
    bin,
    [
      '--headless=new',
      '--remote-debugging-port=0',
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
    { stdio: ['ignore', 'ignore', 'pipe'] }
  )
  stack.defer(() => procKill(proc))
  const port = await portWait(proc),
    tab = await driverReady(
      proc,
      'http://127.0.0.1:' + port + '/json/list',
      6000,
      async (res) => (await res.json())[0]
    ),
    [call, , close] = await wsConnect(tab.webSocketDebuggerUrl)
  stack.defer(close)
  const evalAsync = async (expression) => {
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
      await evalAsync('window.__webc_nav_prev = 1')
      const { errorText, loaderId } = await call('Page.navigate', {
        url: next_url
      })
      if (errorText) throw Error(errorText)
      await waitReady(
        (loaderId ? '!window.__webc_nav_prev && ' : '') +
          'document.readyState === "complete"'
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
