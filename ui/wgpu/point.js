import { $hub, $on, $pointX, $pointY, $un } from '../dom/_.js'
import pointOn from '../dom/point.js'

const SCROLL = 'scroll',
  RESIZE = 'resize',
  TOUCH = 'touch',
  LEAVE = 'pointerleave',
  // Coalesce pointer and layout updates into at most one getBoundingClientRect per frame.
  track = (host, onMove, onReset, wake, global, onShift) => {
    const view = window.visualViewport
    let point,
      last_move,
      dirty = false,
      fresh = false
    const reset = () => {
        if (point) wake()
        point = last_move = undefined
        dirty = fresh = false
        onReset()
      },
      invalidate = () => {
        dirty = true
        onShift?.()
        if (point) wake()
      },
      locate = (force = false) => {
        if (!dirty && !force) return null
        const rect = host.getBoundingClientRect()
        if (dirty && !host.disabled) {
          dirty = false
          // Document effects refresh viewport bounds even without a pointer.
          if (global || point) onMove(rect, point, fresh)
          fresh = false
        }
        return rect
      },
      move = (event, moved = false) => {
        if (host.disabled || !event.isPrimary) return
        if (event.pointerType === TOUCH) {
          if (!global || event.type === LEAVE) return reset()
          if (event.target !== host) return
        }
        if (moved) {
          if (
            !last_move ||
            last_move.clientX !== event.clientX ||
            last_move.clientY !== event.clientY
          )
            fresh = true
          last_move = event
        }
        point = event
        dirty = true
        wake()
      },
      un_li = [
        pointOn(global ? document : host, (event) => move(event, true)),
        $hub(window, SCROLL, invalidate),
        $hub(window, RESIZE, invalidate),
        $hub(window, 'blur', reset),
        $on(document.documentElement, LEAVE, reset),
        $on(host, 'pointercancel', reset),
        reset
      ]
    if (view)
      un_li.push($hub(view, SCROLL, invalidate), $hub(view, RESIZE, invalidate))
    if (global) {
      un_li.push(
        $on(host, 'pointerenter', move),
        $on(host, LEAVE, (event) => {
          onShift?.()
          move(event, false)
        })
      )
    } else {
      un_li.push($on(host, LEAVE, reset))
    }
    return [locate, $un(un_li), reset]
  }

export const pointHost = (host, onMove, onReset, wake) =>
    track(host, onMove, onReset, wake, false),
  pointDoc = (host, onMove, onReset, wake, onShift) =>
    track(host, onMove, onReset, wake, true, onShift),
  // Convert client pointer coordinates to [-1, 1] Y-up normalized device coordinates.
  ndcOf = (rect, point) => [
    $pointX(rect, point, 2) - 1,
    1 - $pointY(rect, point, 2)
  ],
  pointNdc = (host, onMove, onReset, wake) =>
    pointHost(
      host,
      (rect, point) => {
        if (!rect.width || !rect.height) return
        const [nx, ny] = ndcOf(rect, point)
        onMove(nx, ny)
      },
      onReset,
      wake
    )
