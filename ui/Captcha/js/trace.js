import { $hub, $on, $point, $un } from '../../dom/_.js'
import pointOn from '../../dom/point.js'
import deviceOf from '../../Captcha3d/js/device.js'
import traceBuffer from './traceBuffer.js'

export default (hover) => {
  const buffer = traceBuffer()
  let stage, drag, off
  const leave = buffer.leave,
    track = (id) => {
      drag = id
      leave()
    },
    boundary = (e) => {
      if (drag === undefined || drag === e.pointerId) leave()
    },
    move = (evt) => {
      if (
        evt.isTrusted === false ||
        document.hidden ||
        (drag === undefined ? !evt.isPrimary : evt.pointerId !== drag)
      )
        return
      const now = evt.timeStamp
      if (buffer.accepts(now)) {
        const [x, y] = $point(stage, evt)
        buffer.push(now, x, y, deviceOf(evt.pointerType), drag !== undefined)
      }
      // Complete layout reads before a hover animation writes to the DOM.
      hover?.(evt)
    },
    drop = () => {
      off?.()
      off = undefined
    },
    activate = (active) => {
      track(undefined)
      if (!active || !stage) return drop()
      if (off) return
      const un_li = [
        pointOn(document, move),
        $on(document, 'scroll', leave, true),
        $on(document, 'pointerdown', boundary, true),
        $on(document, 'pointerup', boundary, true),
        $on(document, 'pointercancel', boundary, true),
        $on(document.documentElement, 'pointerleave', leave),
        $hub(window, 'resize', leave)
      ]
      const vv = window.visualViewport
      if (vv) un_li.push($on(vv, 'resize', leave), $on(vv, 'scroll', leave))
      off = $un(un_li)
    },
    reset = (scene, at) => {
      stage = scene
      buffer.reset(at)
      activate(!!scene)
    }
  return [reset, buffer.capture, drop, activate, track]
}
