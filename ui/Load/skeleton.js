import './flow.styl'
import './skeleton.styl'
import { $add, $div, $join, $status } from '../dom/_.js'

// Only visible rows need a placeholder, even for a long scrollable list.
export const MAX_ROWS = 12

// Render only on a cache miss. The host controls dimensions through CSS.
export default (rows, cls) => (host, target) => {
  const count = Math.min(rows, MAX_ROWS),
    box = $status(host, target, $join('Skeleton', cls))
  for (let i = 0; i < count; ++i) $add(box, $div('SkeletonRow'))
  return box
}
