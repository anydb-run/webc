import diagnostic from '@webc.site/compile/diagnostic.js'

const DELAY_MS = 60,
  CONFIG = 1,
  CATALOG = 2,
  RELOAD = 4

// One queue per server. Coalesce edits across roots, even during a scan.
export default (scan, publish) => {
  let timer,
    running = false,
    closed = false,
    pending = 0
  const run = async () => {
      timer = undefined
      if (running || closed) return
      running = true
      while (pending && !timer && !closed) {
        const flags = pending
        pending = 0
        try {
          const result = await scan(Boolean(flags & CONFIG))
          if (!closed)
            publish(result, Boolean(flags & CATALOG), Boolean(flags & RELOAD))
        } catch (err) {
          // Retry the failed changes on the next edit, never in a busy loop.
          console.error(diagnostic(err) ?? err)
          const retry = pending
          pending |= flags
          if (!retry) break
        }
      }
      running = false
    },
    schedule = (name, is_ui, is_conf) => {
      if (closed) return
      const dict = name.endsWith('/_.nt')
      if (is_conf || dict) pending |= CONFIG
      if (is_ui) pending |= CATALOG
      if (!dict) pending |= RELOAD
      clearTimeout(timer)
      timer = setTimeout(run, DELAY_MS)
    },
    close = () => {
      closed = true
      clearTimeout(timer)
    }
  return [schedule, close]
}
