import { spawnSync } from 'node:child_process'

// MCP launches its own Safari instance. Activating Safari by name can open
// another personal window instead. Only select a unique, newly started PID.
const ids = () =>
  spawnSync('/usr/bin/pgrep', ['-x', 'Safari'], { encoding: 'utf8' })
    .stdout.trim()
    .split(/\s+/)
    .map(Number)
    .filter(Boolean)

export default () => {
  const existing = new Set(ids())
  let pid
  return () => {
    if (!pid) {
      const fresh = ids().filter((id) => !existing.has(id))
      if (fresh.length !== 1) return
      pid = fresh[0]
    }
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
  }
}
