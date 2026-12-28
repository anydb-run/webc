import { $svg } from '../../dom/_.js'

// Shared SVG stroke-tracing and extrusion-rib helpers for 3D wireframe overlays.
export const strokePath = (d) => {
    const path = $svg('path')
    path.setAttribute('d', d)
    path.setAttribute('pathLength', 1)
    path.setAttribute('stroke-dasharray', '1 2')
    return path
  },
  // Draw one unbroken dash per contour; drop dasharray once closed to avoid seams and float rounding gaps.
  tracePath = (path, t) => {
    const done = t >= 0.999
    path.style.strokeDasharray = done ? 'none' : '1 2'
    path.style.strokeDashoffset = done ? 0 : 1 - t
    // Round caps leave a dot in Safari at zero length.
    path.style.opacity = t > 0 ? 1 : 0
  },
  // Sequence one continuous pen stroke per contour: outer first, then counters.
  contourSpans = (count) => {
    if (count <= 1) return [[0, 1]]
    const outer = 0.68,
      inner_n = count - 1,
      gap = Math.min(0.04, (1 - outer) / (inner_n * 2)),
      share = (1 - outer - gap * inner_n) / inner_n,
      span_li = [[0, outer]]
    for (let i = 0; i < inner_n; ++i)
      span_li.push([outer + gap + i * (share + gap), share])
    return span_li
  },
  // Sample front contour nodes to build extruded connecting rib segments.
  extrudeRibs = (line_li, dx, dy) => {
    let d = ''
    for (const [front, , inner] of line_li) {
      const length = front.getTotalLength(),
        count = inner ? 4 : 10
      for (let i = 0; i < count; ++i) {
        const { x, y } = front.getPointAtLength((i * length) / count)
        d += 'M' + x + ' ' + y + 'l' + dx + ' ' + dy
      }
    }
    return d
  }
