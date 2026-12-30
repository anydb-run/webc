import { bypass, curve, port } from './graph.js'
import labelsPlace from './label.js'

const connect = (meta, slot_map) => {
    const { src, dst, horiz, forward, track } = meta,
      sign = forward ? 1 : -1,
      slotAdd = (node, other, side, key) => {
        const id = node.id + ':' + (horiz ? 0 : 2) + (side > 0 ? 1 : 0)
        let list = slot_map.get(id)
        if (!list) slot_map.set(id, (list = []))
        if (!horiz && side < 0) list.min = node.top_min
        list.push([
          meta,
          key,
          track || (horiz ? other.y + other.h / 2 : other.x + other.w / 2)
        ])
      }
    slotAdd(src, dst, sign, 'start')
    slotAdd(dst, src, -sign, 'end')
  },
  draw = (meta) => {
    const { src, dst, edge, horiz, forward, track, start, end } = meta,
      sign = forward ? 1 : -1,
      [sx, sy] = port(src, horiz, sign, start),
      [ex, ey] = port(dst, horiz, -sign, end),
      lead = sign * 14
    if (meta.early) meta.enter = (horiz ? sx : sy) + lead
    if (meta.late) meta.exit = (horiz ? ex : ey) - lead
    const [d, sample_li] = track
        ? bypass(sx, sy, ex, ey, meta)
        : curve(sx, sy, ex, ey, meta),
      edx = horiz ? sign : 0,
      edy = horiz ? 0 : sign
    Object.assign(edge, { d, sx, sy, ex, ey, edx, edy, sdx: -edx, sdy: -edy })
    meta.sample_li = sample_li
  }

export default (layout, route_li) => {
  const slot_map = new Map()
  for (const meta of route_li) connect(meta, slot_map)
  for (const list of slot_map.values()) {
    const count = list.length,
      spread = count === 2 ? 0.34 : 0.58,
      left = Math.max(-spread, list.min ?? -1),
      right = Math.min(0.68, left + spread * 2)
    if (count > 1) list.sort((a, b) => a[2] - b[2])
    list.forEach(([meta, key], i) => {
      meta[key] = count === 1 ? 0 : left + ((right - left) * i) / (count - 1)
    })
  }
  route_li.forEach(draw)
  labelsPlace(layout, route_li)
}
