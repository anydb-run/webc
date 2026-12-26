import { $add, $busy, $rm, $span, $toggle } from './_.js'

export const FAILED = Symbol(),
  loadTarget = (target) => {
    const spinner = $span('Load Sm'),
      disabled = !!target.disabled
    $toggle(target, 'LoadTarget', true)
    target.disabled = true
    $busy(target, true)
    $add(target, spinner)
    return () => {
      $rm(spinner)
      $toggle(target, 'LoadTarget', false)
      target.disabled = disabled
      $busy(target, false)
    }
  }

// Keep the action busy until its updated view is available.
export default async (body, call, args, target, refresh) => {
  body.inert = true
  $busy(body, true)
  const stop = target && loadTarget(target)
  try {
    const result = await call(...args)
    if (refresh && result > 0) await refresh()
    return result
  } catch {
    return FAILED
  } finally {
    stop?.()
    body.inert = false
    $busy(body, false)
  }
}
