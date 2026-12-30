import { MARGIN } from './const.js'

// Test segments, not just sample points, so a long straight run cannot skip a label.
const crosses = (sample_li, left, top, right, bottom) => {
    let [x, y] = sample_li[0]
    for (let i = 1; i < sample_li.length; ++i) {
      const [u, v] = sample_li[i]
      if (
        Math.max(x, u) > left &&
        Math.min(x, u) < right &&
        Math.max(y, v) > top &&
        Math.min(y, v) < bottom
      ) {
        // Project the box onto the segment normal.
        const dx = u - x,
          dy = v - y
        if (
          Math.abs(dx * (bottom + top - 2 * y) - dy * (left + right - 2 * x)) <=
          Math.abs(dx) * (bottom - top) + Math.abs(dy) * (right - left)
        )
          return true
      }
      x = u
      y = v
    }
    return false
  },
  hit = (box, l, t, r, b) =>
    box.x < r && box.x + box.w > l && box.y < b && box.y + box.h > t,
  labelPlace = (meta, route_li, box_li, layout) => {
    const { edge, sample_li, track, horiz, enter, exit } = meta,
      [w, h] = edge.label_m
    let best = Infinity
    const tryAt = (x, y, cost) => {
      const l = x - w / 2 - 5,
        t = y - h / 2 - 5,
        r = x + w / 2 + 5,
        b = y + h / 2 + 5
      if (l < 0 || t < 0 || r > layout.w || b > layout.h) cost += 100
      for (const box of box_li) if (hit(box, l, t, r, b)) cost += 1000
      if (cost >= best) return
      for (const other of route_li)
        if (other !== meta && crosses(other.sample_li, l, t, r, b)) cost += 200
      if (cost < best) {
        edge.mx = x
        edge.my = y
        best = cost
      }
    }
    if (track) {
      const mid = (enter + exit) / 2
      tryAt(horiz ? mid : track, horiz ? track : mid, 0)
    } else {
      const mid = (sample_li.length - 1) / 2
      tryAt(...sample_li[mid], 0)
      for (let i = 1; best && i <= mid - 2; ++i) {
        tryAt(...sample_li[mid - i], i)
        tryAt(...sample_li[mid + i], i)
      }
    }
    if (best >= 1000) {
      const { mx, my } = edge
      for (let i = 1; i <= 6 && best >= 1000; ++i) {
        const dx = horiz ? 0 : i * (w + 6),
          dy = horiz ? i * (h + 6) : 0
        tryAt(mx + dx, my + dy, 10 + i)
        tryAt(mx - dx, my - dy, 10 + i)
      }
    }
    const x = edge.mx - w / 2,
      y = edge.my - h / 2
    box_li.push({ x, y, w, h })
    layout.left = Math.min(layout.left, x - MARGIN)
    layout.top = Math.min(layout.top, y - MARGIN)
    layout.w = Math.max(layout.w, x + w + MARGIN)
    layout.h = Math.max(layout.h, y + h + MARGIN)
  }

export default (layout, route_li) => {
  const box_li = layout.node_li.slice()
  layout.left = layout.top = 0
  for (const group of layout.group_li) {
    box_li.push(group.title)
  }
  for (const meta of route_li)
    if (meta.label_m) labelPlace(meta, route_li, box_li, layout)
  layout.w -= layout.left
  layout.h -= layout.top
}
