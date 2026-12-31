import { once } from 'node:events'
import { createServer } from 'node:net'

const exited = (proc) => proc.exitCode !== null || proc.signalCode !== null,
  terminate = (proc, signal) => {
    try {
      proc.kill(signal)
    } catch (err) {
      if (!exited(proc) && err.code !== 'ESRCH') throw err
    }
  }

// Startup probes must also time out when the driver accepts a connection but never replies.
export const driverReady = async (proc, url, timeout, read) => {
  const signal = AbortSignal.timeout(timeout)
  let cause
  while (!signal.aborted) {
    if (exited(proc)) throw Error('Driver exited before listening at ' + url)
    try {
      const response = await fetch(url, { signal })
      if (response.ok) {
        const result = await read(response)
        if (result) return result
      } else await response.body?.cancel()
    } catch (err) {
      cause = err
    }
    await Bun.sleep(100)
  }
  throw Error('Driver startup timeout at ' + url, { cause })
}

// Allocate an unused loopback port without relying on hardcoded random ranges.
export const freePort = () =>
    new Promise((resolve, reject) => {
      const srv = createServer()
      srv.once('error', reject)
      srv.listen(0, '127.0.0.1', () => {
        const { port } = srv.address()
        srv.close((err) => (err ? reject(err) : resolve(port)))
      })
    }),
  // Terminate a Node ChildProcess or Bun Subprocess, escalating to SIGKILL on timeout.
  procKill = async (proc, timeout_ms = 3000) => {
    if (!proc || exited(proc)) return
    const wait = proc.exited ?? once(proc, 'exit'),
      force = Promise.withResolvers(),
      timer = setTimeout(() => {
        try {
          if (!exited(proc)) terminate(proc, 'SIGKILL')
        } catch (err) {
          force.reject(err)
        }
      }, timeout_ms)
    try {
      const done = Promise.race([wait, force.promise])
      terminate(proc, 'SIGTERM')
      await done
    } finally {
      clearTimeout(timer)
    }
  },
  // Dispose owned resources when the process receives SIGINT or SIGTERM.
  signalGuard = (onDispose, target = process, exit = process.exit) => {
    let fired = false
    const clean = () => {
        target.off('SIGINT', onInt)
        target.off('SIGTERM', onTerm)
      },
      handle = async (code) => {
        if (fired) return
        fired = true
        clean()
        try {
          await onDispose()
        } catch {
          // Best-effort cleanup during forced termination.
        } finally {
          exit(code)
        }
      },
      onInt = () => void handle(130),
      onTerm = () => void handle(143)
    target.on('SIGINT', onInt)
    target.on('SIGTERM', onTerm)
    return clean
  }
