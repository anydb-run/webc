import { isPending } from '../preload/_.js'
import { $add, $busy, $rm, $span, $toggle } from './_.js'

export const FAILED = Symbol()

const loadTarget = (target) => {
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

// A reset invalidates only this button's attempt, not the shared module.
export const loadAction = (btn, load, apply, failed) => {
  let pending
  const cancel = () => {
      pending?.()
      pending = undefined
    },
    run = async () => {
      if (pending) return
      let value, stop
      try {
        value = load()
        if (isPending(value)) {
          pending = stop = loadTarget(btn)
          value = await value
        }
      } catch (err) {
        if (pending !== stop) return
        cancel()
        return failed(err)
      }
      if (pending !== stop) return
      cancel()
      return apply(value)
    }
  return [run, cancel]
}
