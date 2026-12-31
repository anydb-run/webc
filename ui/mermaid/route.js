import { bypass, curve, port } from './graph.js'
import labelsPlace from './label.js'

// A node owns four slots: left, right, top and bottom.
const connect = (meta, slot_li) => {
    const { src, dst, horiz, forward, track } = meta,
      sign = forward ? 1 : -1,
      slotAdd = (box, other, side, key) => {
        const id = box.port_base + (horiz ? 0 : 2) + (side > 0 ? 1 : 0),
          list = (slot_li[id] ??= [])
        if (!horiz && side < 0) list.min = box.node.top_min
        list.push([
          meta,
          key,
          track || (horiz ? other.y + other.h / 2 : other.x + other.w / 2)
        ])
      }
    slotAdd(src, dst.node, sign, 'start')
    slotAdd(dst, src.node, -sign, 'end')
  },
  draw = (meta, sample) => {
    const { src, dst, edge, horiz, forward, track, start, end } = meta,
      sign = forward ? 1 : -1,
      [sx, sy] = port(src.node, horiz, sign, start),
      [ex, ey] = port(dst.node, horiz, -sign, end),
      lead = sign * 14
    if (meta.early) meta.enter = (horiz ? sx : sy) + lead
    if (meta.late) meta.exit = (horiz ? ex : ey) - lead
    const d = (track ? bypass : curve)(sx, sy, ex, ey, meta, sample),
      edx = horiz ? sign : 0,
      edy = horiz ? 0 : sign
    Object.assign(edge, { d, sx, sy, ex, ey, edx, edy, sdx: -edx, sdy: -edy })
  }

export default (layout, route_li) => {
  const slot_li = [],
    sample = route_li.some((e) => e.label_m)
  for (const meta of route_li) connect(meta, slot_li)
  slot_li.forEach((list) => {
    if (list.length === 1) {
      const [meta, key] = list[0]
      meta[key] = 0
      return
    }
    const count = list.length,
      spread = count === 2 ? 0.34 : 0.58,
      left = Math.max(-spread, list.min ?? -1),
      right = Math.min(0.68, left + spread * 2)
    list.sort((a, b) => a[2] - b[2])
    list.forEach(([meta, key], i) => {
      meta[key] = left + ((right - left) * i) / (count - 1)
    })
  })
  for (const meta of route_li) draw(meta, sample)
  if (sample) labelsPlace(layout, route_li)
}
