import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { DEFAULT_SIZE } from '../const.js'
import pageWait from './pageWait.js'
import { procKill } from './proc.js'

const STP_BIN =
    '/Applications/Safari Technology Preview.app/Contents/MacOS/safaridriver',
  SAFARI_BIN = '/usr/bin/safaridriver',
  driverPick = () => {
    const mode = process.env.WEBC_SAFARI_DRIVER
    if (mode && mode !== 'mcp' && mode !== 'tp' && mode !== 'safari')
      throw Error('WEBC_SAFARI_DRIVER must be safari, mcp or tp')
    const preview = mode === 'tp',
      bin = preview ? STP_BIN : SAFARI_BIN
    if (!existsSync(bin)) throw Error('Missing Safari driver: ' + bin)
    return [bin, preview ? 'Safari Technology Preview' : 'safari']
  },
  isAuthError = (msg) => msg.toLowerCase().includes('remote automation'),
  wdReq = async (base, path, method = 'GET', body) => {
    const res = await fetch(base + path, {
        method,
        signal: AbortSignal.timeout(method === 'DELETE' ? 3000 : 35000),
        headers: body ? { 'content-type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined
      }),
      data = await res.json()
    if (!res.ok || data?.value?.error) {
      const msg = String(
        data?.value?.message || res.statusText || 'WebDriver error'
      )
      throw new Error('Safari WebDriver error: ' + msg)
    }
    return data.value
  },
  portWait = async (base, proc) => {
    for (let i = 0; i < 40; ++i) {
      if (proc.exitCode !== null || proc.signalCode !== null)
        throw new Error('safaridriver exited before listening at ' + base)
      try {
        const res = await fetch(base + '/status')
        if (res.ok) return
      } catch {}
      await Bun.sleep(100)
    }
    throw new Error('safaridriver startup timeout at ' + base)
  }

// Enable Safari remote automation non-interactively via sudo -n; fail fast if password or permission is missing.
export const safariEnable = (bin, run = spawnSync) => {
  if (bin !== SAFARI_BIN && bin !== STP_BIN)
    throw Error('Unsupported Safari driver')
  const res = run('/usr/bin/sudo', ['-n', bin, '--enable'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 10000
  })
  if (res?.status === 0) return true
  const detail = String(res?.stderr || res?.error?.message || '').trim()
  throw new Error(
    'Safari remote automation requires passwordless sudo or manual setup. Run: sudo "' +
      bin +
      '" --enable' +
      (detail ? ' (' + detail + ')' : '')
  )
}

const sessionCreate = async (base, bin, browser_name) => {
  const payload = {
    capabilities: { alwaysMatch: { browserName: browser_name } }
  }
  try {
    return await wdReq(base, '/session', 'POST', payload)
  } catch (err) {
    if (!isAuthError(err.message)) throw err
    safariEnable(bin)
    return wdReq(base, '/session', 'POST', payload)
  }
}

// Launch Safari via W3C WebDriver and return [evalAsync, capturePng, waitReady, close, nav].
export const safariOpen = async (url, opt_li = []) => {
  const [width = DEFAULT_SIZE[0], height = DEFAULT_SIZE[1]] = opt_li,
    [bin, browser_name] = driverPick()
  if (process.env.WEBC_SAFARI_DRIVER === 'mcp')
    return (await import('./safariMcp.js')).default(bin, url, opt_li)
  await using stack = new AsyncDisposableStack()
  const port = 4480 + Math.floor(Math.random() * 200),
    base = 'http://127.0.0.1:' + port,
    proc = spawn(bin, ['-p', String(port)], { stdio: 'ignore' })
  let sid = ''
  // LIFO disposal order: delete WebDriver session -> terminate safaridriver.
  stack.defer(() => procKill(proc))
  stack.defer(async () => {
    const id = sid
    sid = ''
    if (!id) return
    try {
      await wdReq(base, '/session/' + id, 'DELETE')
    } catch {
      // The driver may already have closed the window.
    }
  })
  await portWait(base, proc)
  const session = await sessionCreate(base, bin, browser_name)
  sid = session.sessionId
  const prefix = '/session/' + sid,
    evalAsync = async (expression) => {
      const script =
          'const done = arguments[arguments.length - 1];' +
          '(async()=>{try{done([true,await (' +
          expression +
          '\n)])}catch(e){done([false,String(e)+String(e?.stack||"")])}})()',
        res = await wdReq(base, prefix + '/execute/async', 'POST', {
          script,
          args: []
        })
      if (!Array.isArray(res) || !res[0]) {
        throw new Error(
          'Safari WebGPU page exception: ' + String(res?.[1] ?? res)
        )
      }
      return res[1]
    },
    capturePng = async () => {
      const data = await wdReq(base, prefix + '/screenshot')
      return Buffer.from(data, 'base64')
    },
    waitReady = pageWait(evalAsync),
    goto = async (next_url) => {
      await wdReq(base, prefix + '/url', 'POST', { url: next_url })
      await waitReady('document.readyState === "complete"')
      if (await evalAsync('document.hidden')) {
        const path = prefix + '/window',
          handle = await wdReq(base, path)
        await wdReq(base, path, 'POST', { handle })
        await waitReady('!document.hidden')
      }
    },
    resize = async (w, h) => {
      // WebDriver sets the outer window; measure the browser chrome after layout.
      const set = (width, height) =>
        wdReq(base, prefix + '/window/rect', 'POST', { width, height })
      const outer = await set(w, h),
        [vw, vh] = await evalAsync('[innerWidth,innerHeight]')
      if (vw !== w || vh !== h)
        await set(outer.width + w - vw, outer.height + h - vh)
    }
  await wdReq(base, prefix + '/timeouts', 'POST', { script: 30000 })
  await resize(width, height)
  await goto(url)
  await waitReady('isSecureContext && document.readyState === "complete"')
  const owned = stack.move()
  return [
    evalAsync,
    capturePng,
    waitReady,
    () => owned.disposeAsync(),
    [goto, resize]
  ]
}
