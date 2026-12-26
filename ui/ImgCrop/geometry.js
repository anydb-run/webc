const clamp = (value, low, high) => Math.max(low, Math.min(high, value))

// The same avatar is viewed on other devices. Budget 2x for a 128px avatar.
export const MIN_SIZE = 128 * 2

// The selection and all pointer coordinates are in original image pixels.
export default (width, height, min = MIN_SIZE) => {
  const side = Math.min(width, height)
  if (side < min) return null
  const frame = () => [x, y, size],
    place = (left, top) => {
      x = clamp(left, 0, width - size)
      y = clamp(top, 0, height - size)
    },
    scale = (ratio, dx = 0, dy = 0) => {
      const next = clamp(size * ratio, min, side),
        offset = (size - next) / 2
      size = next
      place(x + offset + dx, y + offset + dy)
    },
    // Keep the opposite corner fixed, even when the pointer leaves the image.
    corner = (sx, sy) => {
      const start = size,
        ax = sx > 0 ? x : x + size,
        ay = sy > 0 ? y : y + size,
        max = Math.min(sx > 0 ? width - ax : ax, sy > 0 ? height - ay : ay)
      return (dx, dy) => {
        // Project onto the diagonal so crossing it never flips the drag direction.
        const delta = (sx * dx + sy * dy) / 2
        size = clamp(start + delta, min, max)
        x = sx > 0 ? ax : ax - size
        y = sy > 0 ? ay : ay - size
      }
    }
  let size = Math.max(side * 0.8, min),
    x = (width - size) / 2,
    y = (height - size) / 2
  return { frame, place, scale, corner }
}
