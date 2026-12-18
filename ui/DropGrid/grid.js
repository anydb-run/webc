// All cells share a size. The outer frame and inter-cell gaps count toward area.
export const gridWidth = (count, w, h, gap, frame, max_w, max_h) => {
  const span = (n, size) => frame + n * size + (n - 1) * gap,
    limit = Math.max(
      1,
      Math.min(count, Math.floor((max_w - frame + gap) / (w + gap)))
    )
  // If scrolling is unavoidable, use the fewest rows.
  let best = span(limit, w),
    area = Infinity,
    diff = Infinity
  for (let cols = 1; cols <= limit; ++cols) {
    const height = span(Math.ceil(count / cols), h)
    if (height > max_h) continue
    const width = span(cols, w),
      size = width * height,
      delta = Math.abs(width - height)
    if (size < area || (size === area && delta <= diff)) {
      best = width
      area = size
      diff = delta
    }
  }
  return best
}

// Reset the previous language's measurements before reading intrinsic sizes.
export default (menu, max_w, max_h) => {
  menu.style.width = ''
  menu.style.maxHeight = ''
  menu.style.setProperty('--drop-cell', 'max-content')
  const css = getComputedStyle(menu),
    gap = parseFloat(css.columnGap),
    frame = 2 * (parseFloat(css.paddingLeft) + parseFloat(css.borderLeftWidth)),
    height = Math.min(max_h, parseFloat(css.maxHeight)),
    { children } = menu
  let w = 0,
    h = 0
  for (const btn of children) {
    const rect = btn.getBoundingClientRect()
    w = Math.max(w, rect.width)
    h = Math.max(h, rect.height)
  }
  w = Math.ceil(w)
  h = Math.ceil(h)
  const width = gridWidth(children.length, w, h, gap, frame, max_w, height)
  menu.style.maxHeight = height + 'px'
  menu.style.setProperty('--drop-cell', w + 'px')
  menu.style.width = width + 'px'
}
