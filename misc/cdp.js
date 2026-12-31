import wsConnect from '../pkg/3d/src/driver/cdp.js'
import { procKill } from '../pkg/3d/src/driver/proc.js'
import { existsSync } from 'node:fs'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const BIN_CAND_LI = [
    process.env.CDP_BIN || '',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
  ],
  browserBinFind = () => {
    for (const p of BIN_CAND_LI) {
      if (p && existsSync(p)) return p
    }
    throw new Error(
      'No headless CDP browser binary found. Set CDP_BIN or CDP_WS.'
    )
  },
  // Wait for browser stderr to print DevTools WebSocket URL
  wsUrlRead = async (proc, timeout_ms = 10000) => {
    const reader = proc.stderr.getReader(),
      dec = new TextDecoder(),
      timer = setTimeout(() => void reader.cancel(), timeout_ms)
    let buf = ''
    try {
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        buf += dec.decode(value, { stream: true })
        const hit = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/)
        if (hit) return hit[1]
      }
    } finally {
      clearTimeout(timer)
      await reader.cancel()
    }
    throw new Error('Timed out waiting for headless CDP WebSocket URL: ' + buf)
  }

// Launch local headless Chromium (or connect to CDP_WS) and return [pageOpen, close] (async disposable).
export const cdpLaunch = async () => {
  await using stack = new AsyncDisposableStack()
  let ws_url = process.env.CDP_WS || ''

  if (!ws_url) {
    const bin = browserBinFind(),
      user_dir = await mkdtemp(join(tmpdir(), 'webc-cdp-'))
    // LIFO disposal: close WS -> terminate Chrome -> delete profile directory.
    stack.defer(() => rm(user_dir, { recursive: true, force: true }))
    const proc = Bun.spawn(
      [
        bin,
        '--headless=new',
        '--remote-debugging-port=0',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--disable-background-networking',
        '--user-data-dir=' + user_dir,
        'about:blank'
      ],
      { stdout: 'pipe', stderr: 'pipe' }
    )
    stack.defer(() => procKill(proc))
    ws_url = await wsUrlRead(proc)
  }

  const [send, onEvent, wsClose] = await wsConnect(ws_url)
  stack.defer(wsClose)
  // Open an isolated page target and return [nav, evalJs, resize, statsGet, statsClear, pageClose]
  const pageOpen = async (w = 1280, h = 800) => {
      const { targetId } = await send('Target.createTarget', {
          url: 'about:blank'
        }),
        { sessionId } = await send('Target.attachToTarget', {
          targetId,
          flatten: true
        }),
        psend = (m, p = {}) => send(m, p, sessionId),
        err_li = [],
        req_li = [],
        fail_li = [],
        req_map = new Map()

      await psend('Page.enable')
      await psend('Runtime.enable')
      await psend('Network.enable')
      await psend('Log.enable')
      await psend('Emulation.setDeviceMetricsOverride', {
        width: w,
        height: h,
        deviceScaleFactor: 1,
        mobile: w <= 500
      })

      const un_li = [
          onEvent('Runtime.exceptionThrown', (p, sid) => {
            if (sid !== sessionId) return
            const detail = p.exceptionDetails
            err_li.push(
              detail?.exception?.description ||
                detail?.text ||
                'Runtime exception'
            )
          }),
          onEvent('Runtime.consoleAPICalled', (p, sid) => {
            if (sid !== sessionId || p.type !== 'error') return
            err_li.push(
              (p.args || [])
                .map((a) => a.value ?? a.description ?? '')
                .join(' ')
            )
          }),
          onEvent('Network.requestWillBeSent', (p, sid) => {
            if (sid !== sessionId) return
            req_map.set(p.requestId, [p.request.url, p.type || ''])
          }),
          onEvent('Network.responseReceived', (p, sid) => {
            if (sid !== sessionId) return
            const { url, status, mimeType } = p.response,
              type = p.type || req_map.get(p.requestId)?.[1] || ''
            req_map.delete(p.requestId)
            req_li.push([url, status, mimeType || '', type])
          }),
          onEvent('Network.loadingFailed', (p, sid) => {
            if (sid !== sessionId) return
            const info = req_map.get(p.requestId) || ['', '']
            req_map.delete(p.requestId)
            if (p.canceled) return
            fail_li.push([info[0], p.errorText || 'failed', info[1]])
          })
        ],
        nav = async (url, timeout_ms = 12000) => {
          await new Promise((ok, fail) => {
            let settled = false
            const done = (err) => {
                if (settled) return
                settled = true
                clearTimeout(timer)
                un()
                if (err) fail(err)
                else ok()
              },
              timer = setTimeout(
                () => done(new Error('CDP nav timeout: ' + url)),
                timeout_ms
              ),
              un = onEvent('Page.loadEventFired', (_p, sid) => {
                if (sid === sessionId) done()
              })
            void (async () => {
              try {
                const res = await psend('Page.navigate', { url })
                if (res?.errorText) done(new Error(res.errorText))
              } catch (err) {
                done(err)
              }
            })()
          })
        },
        evalJs = async (expr) => {
          const { exceptionDetails, result } = await psend('Runtime.evaluate', {
            expression: '(async () => { return (' + expr + ') })()',
            awaitPromise: true,
            returnByValue: true
          })
          if (exceptionDetails) {
            throw new Error(
              exceptionDetails.exception?.description ||
                exceptionDetails.text ||
                'eval failed'
            )
          }
          return result?.value
        },
        resize = async (nw, nh) => {
          await psend('Emulation.setDeviceMetricsOverride', {
            width: nw,
            height: nh,
            deviceScaleFactor: 1,
            mobile: nw <= 500
          })
          await evalJs(
            'new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))'
          )
        },
        statsGet = () => [[...err_li], [...req_li], [...fail_li]],
        statsClear = () => {
          err_li.length = 0
          req_li.length = 0
          fail_li.length = 0
          req_map.clear()
        },
        pageClose = async () => {
          for (const un of un_li) un()
          await send('Target.closeTarget', { targetId }).catch(() => {})
        }

      return [nav, evalJs, resize, statsGet, statsClear, pageClose]
    },
    owned = stack.move(),
    close = () => owned.disposeAsync(),
    handle = [pageOpen, close]
  handle[Symbol.asyncDispose] = close
  return handle
}
