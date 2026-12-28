import { spawnSync } from 'node:child_process'

// Only automation instances are candidates. Keep the launch time as well as
// the PID, since a PID may be reused after the driver exits.
const EXIT_GRACE_MS = 500

const snapshot = () => {
  const ids = spawnSync('/usr/bin/pgrep', ['-x', 'Safari'], {
    encoding: 'utf8'
  })
  if (ids.status === 1) return new Map()
  if (ids.status !== 0) return
  const ps = spawnSync(
    '/bin/ps',
    [
      '-ww',
      '-o',
      'pid=,lstart=,command=',
      '-p',
      ids.stdout.trim().replaceAll('\n', ',')
    ],
    { encoding: 'utf8' }
  )
  if (ps.status !== 0) return
  const result = new Map()
  for (const line of ps.stdout.trim().split('\n')) {
    if (
      /\/Safari\.app\/Contents\/MacOS\/Safari .*--automation(?: |$)/.test(line)
    )
      result.set(parseInt(line, 10), line.trim())
  }
  return result
}

export default (read = snapshot, kill = process.kill) => {
  const existing = read()
  let pid, identity
  const capture = () => {
      if (!existing) return
      const current = read()
      if (!current) return
      const fresh = [...current.keys()].filter((id) => !existing.has(id))
      if (fresh.length !== 1) return
      pid = fresh[0]
      identity = current.get(pid)
    },
    alive = () => pid && read()?.get(pid) === identity,
    focus = () => {
      if (!alive()) return
      spawnSync(
        '/usr/bin/osascript',
        [
          '-l',
          'JavaScript',
          '-e',
          "ObjC.import('AppKit'); const app = $.NSRunningApplication.runningApplicationWithProcessIdentifier(" +
            pid +
            "); if (app && ObjC.unwrap(app.executableURL.lastPathComponent) === 'Safari') app.activateWithOptions(3)"
        ],
        { timeout: 3000 }
      )
    },
    release = async () => {
      // LaunchServices owns Safari, so a dead driver can leave its app running.
      if (!alive()) return
      for (const signal of ['SIGTERM', 'SIGKILL']) {
        await Bun.sleep(EXIT_GRACE_MS)
        if (!alive()) return
        try {
          kill(pid, signal)
        } catch (err) {
          if (err.code !== 'ESRCH') throw err
          return
        }
      }
    }
  return [capture, focus, release]
}
