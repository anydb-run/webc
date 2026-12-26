import { clamp } from '../../ease/_.js'

// Each hexadecimal pair is one point on a 16 x 16 writing grid. Spaces lift
// the pen. Project onto the nearest segment, weighting time by pen travel.
export default (guide) => {
  if (!guide) return
  const edges = []
  let length = 0
  for (const stroke of guide.split(' ')) {
    let x, y
    for (let i = 0; i < stroke.length; i += 2) {
      const p = parseInt(stroke.slice(i, i + 2), 16),
        u = p >> 4,
        v = p & 15
      if (i) {
        const dx = u - x,
          dy = v - y,
          sq = dx * dx + dy * dy,
          span = Math.sqrt(sq)
        edges.push([x, y, dx, dy, 1 / sq, length, span])
        length += span
      }
      x = u
      y = v
    }
    length += 1
  }
  return (x, y) => {
    let best = Infinity,
      at = 0
    for (const edge of edges) {
      const a = 15 * x - edge[0],
        b = 15 * y - edge[1],
        dx = edge[2],
        dy = edge[3],
        t = clamp((a * dx + b * dy) * edge[4]),
        u = a - dx * t,
        v = b - dy * t,
        d = u * u + v * v
      if (d < best) {
        best = d
        at = edge[5] + t * edge[6]
      }
    }
    return at / (length - 1)
  }
}

// Adjacent pens hand off cleanly so characters read one stroke at a time.
export const writingSpan = (from, to) => {
  const pad = (to - from) * 0.04,
    start = clamp(from - pad)
  return [start, clamp(to + pad) - start]
}
