import { once } from 'node:events'

// Terminate a Node ChildProcess or Bun Subprocess, escalating to SIGKILL on timeout.
export const procKill = async (proc, timeout_ms = 3000) => {
    if (!proc || proc.exitCode !== null || proc.signalCode !== null) return
    const wait = proc.exited ?? once(proc, 'exit'),
      timer = setTimeout(() => {
        try {
          proc.kill('SIGKILL')
        } catch {}
      }, timeout_ms)
    try {
      proc.kill('SIGTERM')
    } catch {}
    try {
      await wait
    } catch {
      // Ignore exit listener failures after the child is already gone.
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
