import { $on, $point, $un } from '../dom/_.js'

const KEY_STEP = new Map([
  ['ArrowLeft', [-1, 0]],
  ['ArrowRight', [1, 0]],
  ['ArrowUp', [0, -1]],
  ['ArrowDown', [0, 1]]
])

export default (stage, handle_map, image, crop, draw, reveal) => {
  let drag
  const pointer_map = new Map(),
    point = (event) =>
      $point(stage, event, image.naturalWidth, image.naturalHeight),
    pan = ([u, v]) => {
      const [x, y] = crop.frame()
      return (a, b) => crop.place(x + a - u, y + b - v)
    },
    center = (u, v) => {
      const [, , size] = crop.frame()
      crop.place(u - size / 2, v - size / 2)
      draw()
    },
    down = (event) => {
      if (event.button !== 0 || pointer_map.size === 2) return
      const start = point(event),
        [u, v] = start,
        corner = handle_map.get(event.target)
      stage.setPointerCapture(event.pointerId)
      pointer_map.set(event.pointerId, start)
      if (pointer_map.size === 2) return
      if (corner) {
        const resize = crop.corner(...corner)
        drag = (a, b) => resize(a - u, b - v)
        return
      }
      if (event.target === stage) {
        // Wait for a tap. A native swipe cancels the pointer instead.
        if (event.pointerType === 'touch') {
          drag = undefined
          return
        }
        center(u, v)
      }
      drag = pan(start)
    },
    move = (event) => {
      const prev = pointer_map.get(event.pointerId)
      if (!prev) return
      const next = point(event),
        [u, v] = next
      pointer_map.set(event.pointerId, next)
      if (pointer_map.size === 1) {
        if (!drag) return
        drag(u, v)
      } else {
        const [x, y] = prev,
          [first, second] = pointer_map.values(),
          [a, b] = first === next ? second : first,
          distance = Math.hypot(x - a, y - b)
        if (distance)
          crop.scale(
            Math.hypot(u - a, v - b) / distance,
            (u - x) / 2,
            (v - y) / 2
          )
      }
      draw()
    },
    up = ({ pointerId, type }) => {
      const end = pointer_map.get(pointerId)
      if (!pointer_map.delete(pointerId)) return
      if (!pointer_map.size && !drag && type === 'pointerup') center(...end)
      drag = pointer_map.size
        ? pan(pointer_map.values().next().value)
        : undefined
    },
    key = (event) => {
      const step = KEY_STEP.get(event.key)
      if (step) {
        const [x, y, size] = crop.frame(),
          [dx, dy] = step,
          distance = event.shiftKey ? 1 : size / 32
        crop.place(x + dx * distance, y + dy * distance)
      } else if (event.key === '+' || event.key === '=') crop.scale(1.1)
      else if (event.key === '-') crop.scale(1 / 1.1)
      else return
      event.preventDefault()
      draw()
      reveal()
    }
  return $un([
    $on(stage, 'pointerdown', down),
    $on(stage, 'pointermove', move),
    $on(stage, 'pointerup', up),
    $on(stage, 'pointercancel', up),
    $on(stage, 'lostpointercapture', up),
    $on(stage, 'keydown', key)
  ])
}
