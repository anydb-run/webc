import { $hub, $un } from '../../dom/_.js'

const REQUEST_MS = 8000

// Defer loading in inactive windows. Never resend a possibly consumed ticket.
export default (reload, failed, onActive) => {
  let active = !document.hidden && document.hasFocus(),
    request,
    deferred,
    timeout
  const cancel = () => {
      clearTimeout(timeout)
      request?.abort()
      request = deferred = undefined
    },
    run = async (task, done) => {
      cancel()
      if (!active) {
        deferred = () => run(task, done)
        return
      }
      request = new AbortController()
      const { signal } = request
      timeout = setTimeout(failed, REQUEST_MS)
      try {
        const result = await task(signal)
        if (signal.aborted) return
        clearTimeout(timeout)
        request = undefined
        done(result)
      } catch (err) {
        if (!signal.aborted) failed(err)
      }
    },
    change = (next) => {
      if (next === active) return
      active = next
      onActive(active)
      if (active) deferred?.()
      else if (request) reload()
    },
    sync = () => change(!document.hidden && document.hasFocus()),
    leave = () => change(false),
    drop = $un([
      $hub(window, 'blur', leave),
      $hub(window, 'focus', sync),
      $hub(document, 'focusin', sync),
      $hub(window, 'pagehide', leave),
      $hub(window, 'pageshow', sync),
      $hub(document, 'visibilitychange', sync),
      cancel
    ])
  onActive(active)
  return { run, cancel, drop, resume: () => change(!document.hidden) }
}
