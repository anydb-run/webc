import pointOn from './point.js'
import { $on, $un } from './_.js'

// Pointer capture routes movement and all termination events to the same node.
export default (target, move, end) =>
  $un([
    ...(move ? [pointOn(target, move)] : []),
    $on(target, 'pointerup', end),
    $on(target, 'pointercancel', end),
    $on(target, 'lostpointercapture', end)
  ])
