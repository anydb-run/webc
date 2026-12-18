import resizeBind from '../dom/resize.js'
import {
  $add,
  $on,
  $rm,
  $root,
  $rtl,
  $toggle,
  $un,
  $unClear
} from '../dom/_.js'

const MIN_THUMB = 16,
  PAD = 3,
  HIDE_MS = 1000,
  { max, min, round } = Math,
  clamp = (value, limit) => max(0, min(value, limit))

// Use physical coordinates for pointer events. RTL scrollLeft runs from -range to 0.
export const scrollBind = (root, view, inner, bar, thumb, horizontal) => {
  const size = horizontal ? 'Width' : 'Height',
    client_size = 'client' + size,
    scroll_size = 'scroll' + size,
    scroll_pos = horizontal ? 'scrollLeft' : 'scrollTop',
    client_pos = horizontal ? 'clientX' : 'clientY',
    style_size = size.toLowerCase(),
    style_pos = horizontal ? 'left' : 'top',
    drag_li = []
  let range = 0,
    travel,
    length,
    origin,
    last,
    timer

  const hide = () => {
      bar.style.opacity = '0'
    },
    move = () => {
      if (range <= 0) return
      const pos = clamp(view[scroll_pos] - origin, range)
      if (last !== undefined && last !== pos) {
        bar.style.opacity = '1'
        clearTimeout(timer)
        timer = setTimeout(hide, HIDE_MS)
      }
      last = pos
      thumb.style[style_pos] = PAD + round((travel * pos) / range) + 'px'
    },
    stop = () => $unClear(drag_li),
    sync = () => {
      const viewport = view[client_size],
        content = max(inner[scroll_size], view[scroll_size]),
        track_size = viewport - PAD * 2
      range = content - viewport
      if (range <= 0 || track_size <= 1) {
        stop()
        $rm(bar)
        range = 0
        last = undefined
        return
      }
      origin = horizontal && $rtl(view) ? -range : 0
      length = min(
        track_size - 1,
        max(MIN_THUMB, round((viewport * viewport) / content))
      )
      travel = track_size - length
      thumb.style[style_size] = length + 'px'
      if (!bar.parentNode) $add(root, bar)
      move()
    },
    drag = (event) => {
      if (drag_li.length) return
      const body = $root(),
        { pointerId } = event,
        start = event[client_pos],
        initial = view[scroll_pos],
        end = (e) => {
          if (e.pointerId === pointerId) stop()
        },
        update = (e) => {
          if (e.pointerId !== pointerId) return
          view[scroll_pos] =
            initial + round((range * (e[client_pos] - start)) / travel)
          move()
        }
      bar.setPointerCapture(pointerId)
      $toggle(body, 'ScrollDrag', true)
      $toggle(bar, 'Drag', true)
      drag_li.push(
        $on(body, 'pointermove', update),
        $on(body, 'pointerup', end),
        $on(body, 'pointercancel', end),
        $on(body, 'lostpointercapture', end),
        () => {
          $toggle(body, 'ScrollDrag', false)
          $toggle(bar, 'Drag', false)
        }
      )
    },
    track = (event) => {
      if (drag_li.length) return
      const offset = event[client_pos] - bar.getBoundingClientRect()[style_pos]
      view[scroll_pos] =
        origin + round(range * clamp((offset - PAD - length / 2) / travel, 1))
      move()
      drag(event)
    }

  hide()
  const un_li = [
    resizeBind(sync, view, inner),
    $on(bar, 'pointerdown', track),
    $on(thumb, 'pointerdown', (e) => {
      e.stopPropagation()
      drag(e)
    }),
    $on(view, 'scroll', move),
    stop
  ]
  return [
    sync,
    $un(un_li, () => {
      clearTimeout(timer)
      $rm(bar)
    })
  ]
}
