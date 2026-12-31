import { $on } from '../dom/_.js'

const topOf = (view) => view.scrollTop ?? view.scrollY

// Measure a direction change from the last peak or trough, not the last event.
export default (scroll_view, onChange, offset = 48, delta = 6) => {
  let last_top = topOf(scroll_view),
    hidden = false,
    floated = last_top > offset
  if (floated) onChange(hidden, floated)
  return $on(scroll_view, 'scroll', () => {
    const top = topOf(scroll_view),
      diff = top - last_top,
      next_floated = top > offset,
      next_hidden = next_floated && (hidden ? diff > -delta : diff >= delta)
    if (!next_floated || (next_hidden ? diff > 0 : diff < 0)) last_top = top
    if (next_hidden === hidden && next_floated === floated) return
    hidden = next_hidden
    floated = next_floated
    onChange(hidden, floated)
  })
}
