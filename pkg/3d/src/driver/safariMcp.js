import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline'
import { DEFAULT_SIZE } from '../const.js'
import pageWait from './pageWait.js'
import { procKill } from './proc.js'
import safariFocus from './safariFocus.js'

// The driver accepts one newline-delimited JSON-RPC message per request.
const EXIT_GRACE_MS = 1000,
  CLOSE_MS = 2000,
  REQUEST_MS = 35000

const connect = (bin) => {
  const child = spawn(bin, ['--mcp'], { stdio: ['pipe', 'pipe', 'inherit'] }),
    lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]()
  child.stdin.on('error', () => {})
  let id = 0,
    busy = false,
    closing
  // EOF lets safaridriver close its automation window. Escalate only if it
  // stops responding. A timeout and the scope disposer share the same wait.
  const running = () => child.exitCode === null && child.signalCode === null,
    shutdown = async () => {
      if (!running()) return
      const timer = setTimeout(
        () => void procKill(child, EXIT_GRACE_MS),
        EXIT_GRACE_MS
      )
      try {
        const exited = once(child, 'exit')
        child.stdin.end()
        await exited
      } finally {
        clearTimeout(timer)
      }
    },
    finish = () => (closing ??= shutdown()),
    send = (method, params, id) =>
      child.stdin.write(
        JSON.stringify({ jsonrpc: '2.0', method, params, id }) + '\n'
      ),
    request = async (method, params) => {
      if (closing || busy) throw Error('Safari MCP closed or busy')
      busy = true
      const key = ++id,
        timer = setTimeout(
          finish,
          params.name === 'close_tab' ? CLOSE_MS : REQUEST_MS
        )
      try {
        send(method, params, key)
        while (true) {
          const { value, done } = await lines.next()
          if (done)
            throw Error(
              'Safari MCP closed or timed out during ' + (params.name || method)
            )
          const msg = JSON.parse(value)
          if (msg.id !== key) continue
          if (msg.error) throw Error(msg.error.message)
          return msg.result
        }
      } finally {
        busy = false
        clearTimeout(timer)
      }
    },
    call = async (name, args = {}) => {
      const res = await request('tools/call', { name, arguments: args }),
        text = res.content[0].text
      if (res.isError) throw Error(name + ': ' + text)
      return text
    },
    start = async () => {
      await request('initialize', {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'webc-3d', version: '1' }
      })
      send('notifications/initialized', {})
      return JSON.parse(await call('create_tab')).handle
    },
    stop = async (handle) => {
      try {
        if (handle && !busy && !closing && running())
          await call('close_tab', { handle })
      } finally {
        await finish()
      }
    }
  return [start, call, stop]
}

export default async (
  bin,
  url,
  [width = DEFAULT_SIZE[0], height = DEFAULT_SIZE[1]]
) => {
  await using resources = new AsyncDisposableStack()
  const dir = await mkdtemp(join(tmpdir(), 'webc-safari-')),
    savePath = join(dir, 'frame.png')
  resources.defer(() => rm(dir, { recursive: true, force: true }))
  const [captureApp, focus, releaseApp] = safariFocus(),
    [start, call, stop] = connect(bin),
    run = async (expr) => {
      const expression =
          'return (async()=>{try{return [true,await (' +
          expr +
          '\n)]}catch(e){return [false,String(e)]}})()',
        [ok, value] = JSON.parse(
          await call('evaluate_javascript', { expression })
        )
      if (!ok) throw Error('Safari page exception: ' + value)
      return value
    },
    wait = pageWait(run),
    visible = async () => {
      if (!(await run('document.hidden'))) return
      // Switching spaces may finish after the driver acknowledges switch_tab.
      await call('switch_tab', { handle })
      for (let i = 0; i < 2; ++i) {
        focus()
        for (let j = 0; j < 12; ++j) {
          await Bun.sleep(150)
          if (!(await run('document.hidden'))) return
        }
      }
      throw Error(
        'Safari automation window is hidden. Keep the test window visible.'
      )
    },
    evaluate = async (expr) => {
      await visible()
      return run(expr)
    },
    capture = async () => {
      await visible()
      await call('screenshot', { savePath })
      const data = await readFile(savePath)
      await rm(savePath)
      return data
    },
    goto = async (url) => {
      await call('navigate_to_url', { url })
      await call('switch_tab', { handle })
      await visible()
      await wait('document.readyState === "complete"')
    },
    resize = async (width, height) => {
      const [dw, dh] = await evaluate(
        '[outerWidth-innerWidth,outerHeight-innerHeight]'
      )
      await call('set_viewport_size', {
        width: width + dw,
        height: height + dh
      })
      await wait('innerWidth === ' + width + ' && innerHeight === ' + height)
    }
  let handle
  resources.defer(releaseApp)
  resources.defer(() => stop(handle))
  handle = await start()
  captureApp()
  await goto(url)
  await resize(width, height)
  const owned = resources.move()
  return [evaluate, capture, wait, () => owned.disposeAsync(), [goto, resize]]
}
