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
  // Open WebSocket connection to a CDP endpoint and return [send, onEvent, close]
  wsConnect = (ws_url) =>
    new Promise((resolve, reject) => {
      const ws = new WebSocket(ws_url),
        pending_map = new Map(),
        evt_map = new Map()
      let seq = 0

      const failAll = (err) => {
        for (const [, fail] of pending_map.values()) fail(err)
        pending_map.clear()
      }
      ws.onopen = () => {
        const send = (method, param_obj = {}, session_id = '') =>
            new Promise((ok, fail) => {
              const id = ++seq,
                msg = session_id
                  ? { id, method, params: param_obj, sessionId: session_id }
                  : { id, method, params: param_obj }
              pending_map.set(id, [ok, fail])
              ws.send(JSON.stringify(msg))
            }),
          onEvent = (method, fn) => {
            let set = evt_map.get(method)
            if (!set) {
              set = new Set()
              evt_map.set(method, set)
            }
            set.add(fn)
            return () => set.delete(fn)
          },
          close = () => {
            try {
              ws.close()
            } catch {}
          }
        resolve([send, onEvent, close])
      }
      ws.onerror = (err) => {
        failAll(new Error('CDP WebSocket error'))
        reject(err)
      }
      ws.onclose = () => {
        failAll(new Error('CDP WebSocket closed'))
      }
      ws.onmessage = (ev) => {
        const { id, error, result, method, params, sessionId } = JSON.parse(
          String(ev.data)
        )
        if (id) {
          const hit = pending_map.get(id)
          if (hit) {
            pending_map.delete(id)
            if (error) hit[1](new Error(error.message || 'CDP error'))
            else hit[0](result)
          }
          return
        }
        if (method) {
          const set = evt_map.get(method)
          if (set) {
            for (const fn of [...set]) fn(params, sessionId || '')
          }
        }
      }
    }),
  // Wait for browser stderr to print DevTools WebSocket URL
  wsUrlRead = async (proc, timeout_ms = 10000) => {
    const reader = proc.stderr.getReader(),
      dec = new TextDecoder(),
      deadline = Date.now() + timeout_ms
    let buf = ''
    while (Date.now() < deadline) {
      const { value, done } = await reader.read()
      if (done) break
      buf += dec.decode(value, { stream: true })
      const hit = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (hit) {
        void reader.cancel().catch(() => {})
        return hit[1]
      }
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
        '--disable-gpu',
        '--disable-extensions',
        '--disable-background-networking',
        '--user-data-dir=' + user_dir,
        'about:blank'
      ],
      { stdout: 'pipe', stderr: 'pipe' }
    )
    stack.defer(async () => {
      if (proc.exitCode !== null || proc.signalCode !== null) return
      const timer = setTimeout(() => {
        try {
          proc.kill('SIGKILL')
        } catch {}
      }, 3000)
      try {
        proc.kill('SIGTERM')
      } catch {}
      try {
        await proc.exited
      } finally {
        clearTimeout(timer)
      }
    })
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
            req_li.push([url, status, mimeType || '', type])
          }),
          onEvent('Network.loadingFailed', (p, sid) => {
            if (sid !== sessionId || p.canceled) return
            const info = req_map.get(p.requestId) || ['', '']
            fail_li.push([info[0], p.errorText || 'failed', info[1]])
          })
        ],
        nav = async (url, timeout_ms = 12000) => {
          await new Promise((ok, fail) => {
            const timer = setTimeout(() => {
                un()
                fail(new Error('CDP nav timeout: ' + url))
              }, timeout_ms),
              un = onEvent('Page.loadEventFired', (_p, sid) => {
                if (sid !== sessionId) return
                clearTimeout(timer)
                un()
                ok()
              })
            void psend('Page.navigate', { url })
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
