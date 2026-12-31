import { $i18n } from '../$i18n/_.js'
import { $un } from '../dom/_.js'
import { setOnError } from '../net/_.js'
import { toastErr } from './_.js'

const NOTICE_S = 5

// Parallel document requests can all fail during the same outage.
export default () => {
  let message,
    close,
    last,
    until = 0
  return $un([
    $i18n((failed) => (message = failed)),
    setOnError((label, err) => {
      const now = performance.now(),
        status = Number.isInteger(err) ? 'HTTP ' + err : '',
        text = message || label || err.name
      if (last === status && now < until) return
      last = status
      until = now + NOTICE_S * 1000
      close?.(true)
      close = toastErr(status ? text + ' · ' + status : text, NOTICE_S)
    }),
    () => close?.(true)
  ])
}
