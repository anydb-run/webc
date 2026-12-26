import { $hub, $on, $point, $un } from '../../dom/_.js'
import pointOn from '../../dom/point.js'
import { deviceOf } from '../../Captcha3d/js/device.js'
import { BOARD_MS, SAMPLE_MS, TRACE_LIMIT } from './contract.js'

// Decimate the older half in place. A gap must survive the removal of its point.
const thin = (samples) => {
  let n = 1
  const middle = (TRACE_LIMIT + 1) >> 1
  for (let i = 2; i <= middle; i += 2) {
    const sample = samples[i]
    sample[3] ||= samples[i - 1][3] || sample[4] !== samples[i - 1][4]
    samples[n++] = sample
  }
  samples.splice(n, middle + 1 - n)
}

export default () => {
  const samples = []
  let stage,
    ready_at,
    last,
    split,
    drag,
    off,
    focused = true
  const leave = () => {
      split = true
    },
    track = (id) => {
      drag = id
      leave()
    },
    boundary = (e) => {
      if (drag === undefined || drag === e.pointerId) leave()
    },
    move = (evt) => {
      if (
        document.hidden ||
        (drag === undefined ? !evt.isPrimary : evt.pointerId !== drag)
      )
        return
      const now = evt.timeStamp
      if (now < ready_at || now - ready_at > BOARD_MS || now - last < SAMPLE_MS)
        return
      const [x, y] = $point(stage, evt)
      if (!Number.isFinite(x) || !Number.isFinite(y)) return
      if (samples.length === TRACE_LIMIT) thin(samples)
      samples.push([now, x, y, split, deviceOf(evt.pointerType)])
      split = false
      last = now
    },
    drop = () => {
      off?.()
      off = undefined
    },
    sync = () => {
      if (!focused || ready_at === undefined) return drop()
      if (off) return
      off = $un([
        pointOn(document, move),
        $on(document, 'scroll', leave, true),
        $on(document, 'pointerdown', boundary, true),
        $on(document, 'pointerup', boundary, true),
        $on(document, 'pointercancel', boundary, true),
        $on(document.documentElement, 'pointerleave', leave),
        $hub(window, 'resize', leave)
      ])
    },
    reset = (scene) => {
      stage = scene
      samples.length = 0
      ready_at = scene ? performance.now() : undefined
      last = -Infinity
      track(undefined)
      sync()
    },
    activate = (value) => {
      focused = value
      track(undefined)
      sync()
    },
    capture = (kind, at = performance.now()) => {
      const points = []
      let gap = true
      for (const [time, x, y, start, type] of samples) {
        if (type !== kind || time > at) {
          gap = true
          continue
        }
        points.push([at - time, x, y, gap || start])
        gap = false
      }
      return [kind, Math.max(0, at - ready_at), points]
    }
  return [reset, capture, drop, activate, track]
}
