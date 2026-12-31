import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, renameSync, rmSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { createInterface } from 'node:readline'
import { DEFAULT_SIZE } from '../const.js'
import pageWait from './pageWait.js'
import { procKill } from './proc.js'

const PKG_DIR = resolve(import.meta.dirname, '../..'),
  SRC_DIR = join(PKG_DIR, 'native/webkit'),
  SRC_LI = ['view.h', 'view.m', 'main.m'].map((f) => join(SRC_DIR, f)),
  CACHE_DIR = join(PKG_DIR, '.cache'),
  BIN_PATH = join(CACHE_DIR, 'webkit-runner'),
  compilerPick = () => {
    const zig = Bun.which('zig')
    if (zig) return [zig, ['cc']]
    if (existsSync('/usr/bin/clang')) return ['/usr/bin/clang', []]
    throw new Error(
      'Neither zig nor /usr/bin/clang found to build webkit-runner'
    )
  },
  sdkPath = () => {
    const res = spawnSync('/usr/bin/xcrun', ['--show-sdk-path'], {
      encoding: 'utf8'
    })
    if (res.status !== 0 || !res.stdout.trim())
      throw new Error('Failed to locate macOS SDK via xcrun --show-sdk-path')
    return res.stdout.trim()
  },
  needsBuild = () => {
    if (!existsSync(BIN_PATH)) return true
    const bin_mtime = statSync(BIN_PATH).mtimeMs
    for (const src of SRC_LI) {
      if (statSync(src).mtimeMs > bin_mtime) return true
    }
    return false
  }

// Compile the native offscreen WKWebView runner into pkg/3d/.cache/ when missing or stale.
const webkitBuild = () => {
  if (process.platform !== 'darwin')
    throw new Error('Offscreen WebKit runner is only supported on macOS')
  if (!needsBuild()) return BIN_PATH
  mkdirSync(CACHE_DIR, { recursive: true })
  const [cc, prefix] = compilerPick(),
    sdk = sdkPath(),
    tmp = BIN_PATH + '.' + process.pid,
    res = spawnSync(
      cc,
      [
        ...prefix,
        '-x',
        'objective-c',
        '-O2',
        '-fobjc-arc',
        '-isysroot',
        sdk,
        '-iframework',
        join(sdk, 'System/Library/Frameworks'),
        '-isystem',
        join(sdk, 'usr/include'),
        '-framework',
        'Cocoa',
        '-framework',
        'WebKit',
        '-o',
        tmp,
        join(SRC_DIR, 'view.m'),
        join(SRC_DIR, 'main.m')
      ],
      { encoding: 'utf8' }
    )
  if (res.status !== 0) {
    rmSync(tmp, { force: true })
    throw new Error(
      'Failed to build webkit-runner: ' +
        (res.stderr || res.stdout || 'exit ' + res.status)
    )
  }
  renameSync(tmp, BIN_PATH)
  return BIN_PATH
}

// Launch zero-popup offscreen WKWebView (system WebKit + Metal) and return [evalAsync, capturePng, waitReady, close, nav].
export const webkitOpen = async (url, opt_li = []) => {
  await using stack = new AsyncDisposableStack()
  const [width = DEFAULT_SIZE[0], height = DEFAULT_SIZE[1]] = opt_li,
    bin = webkitBuild(),
    proc = spawn(bin, [String(width), String(height)], {
      stdio: ['pipe', 'pipe', 'inherit']
    }),
    rl = createInterface({ input: proc.stdout }),
    pending = new Map(),
    boot = Promise.withResolvers()
  // Ignore EPIPE when the runner exits while a final quit command is flushing.
  proc.stdin.on('error', () => {})
  let seq = 0,
    closed = false
  const failAll = (err) => {
      if (closed) return
      closed = true
      boot.reject(err)
      for (const [, reject, timer] of pending.values()) {
        clearTimeout(timer)
        reject(err)
      }
      pending.clear()
    },
    readLoop = async () => {
      try {
        for await (const line of rl) {
          if (!line) continue
          const msg = JSON.parse(line)
          if (msg.ready) {
            boot.resolve(msg)
            continue
          }
          const entry = pending.get(msg.id)
          if (!entry) continue
          pending.delete(msg.id)
          const [resolve, reject, timer] = entry
          clearTimeout(timer)
          if (msg.ok) resolve(msg)
          else reject(new Error('WebKit runner error: ' + msg.error))
        }
        failAll(new Error('webkit-runner closed stdout'))
      } catch (err) {
        failAll(err)
      }
    },
    send = (payload) => proc.stdin.write(JSON.stringify(payload) + '\n'),
    call = (cmd, extra = {}) =>
      new Promise((resolve, reject) => {
        if (closed) {
          reject(new Error('webkit-runner already closed'))
          return
        }
        const id = ++seq,
          timer = setTimeout(() => {
            pending.delete(id)
            void procKill(proc, 1000)
            reject(new Error('webkit-runner timed out during ' + cmd))
          }, 35000)
        pending.set(id, [resolve, reject, timer])
        try {
          send({ id, cmd, ...extra })
        } catch (err) {
          pending.delete(id)
          clearTimeout(timer)
          reject(err)
        }
      })
  // LIFO disposal order: send quit + close stdin -> wait/kill runner process.
  stack.defer(() => {
    failAll(new Error('webkit-runner disposed'))
    rl.close()
    return procKill(proc)
  })
  stack.defer(() => {
    try {
      if (proc.exitCode === null && !proc.killed) {
        send({ cmd: 'quit' })
        proc.stdin.end()
      }
    } catch (err) {
      if (err.code !== 'EPIPE' && proc.exitCode === null) throw err
    }
  })
  void readLoop()
  const boot_timer = setTimeout(() => {
    void procKill(proc, 1000)
    failAll(new Error('webkit-runner timed out during startup'))
  }, 35000)
  try {
    const ready_msg = await boot.promise
    if (!ready_msg?.ready)
      throw new Error('webkit-runner failed to report ready')
  } finally {
    clearTimeout(boot_timer)
  }
  const evalAsync = async (expression) => {
      const res = await call('eval', { expr: expression }),
        [ok, value] = JSON.parse(res.json)
      if (!ok) throw new Error('WebKit page exception: ' + String(value))
      return value
    },
    capturePng = async () => Buffer.from((await call('shot')).png, 'base64'),
    waitReady = pageWait(evalAsync),
    goto = async (next_url) => {
      await call('goto', { url: next_url })
      await waitReady('document.readyState === "complete"')
    },
    resize = async (w, h) => {
      await call('resize', { width: w, height: h })
      await waitReady('innerWidth === ' + w + ' && innerHeight === ' + h)
    }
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
