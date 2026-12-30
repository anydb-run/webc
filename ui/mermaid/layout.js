import {
  DIR_BT,
  DIR_LR,
  DIR_RL,
  FONT_EDGE,
  FONT_GROUP,
  FONT_NODE,
  FONT_DETAIL,
  TITLE_GAP,
  TITLE_INSET,
  TITLE_CLEAR,
  GROUP_PAD,
  MARGIN,
  NODE_GAP,
  PAD_X,
  PAD_Y,
  RANK_GAP,
  TRACK_GAP,
  SH_RECT,
  SH_CIRCLE,
  SH_CYL,
  SH_DIAM,
  SH_STADIUM,
  SH_SUB
} from './const.js'
import rankScope from './rank.js'
import route from './route.js'
import { measureText } from './text.js'

const nodeSize = (shape, tw, th) => {
    if (shape === SH_CYL) {
      const w = Math.max(tw + PAD_X * 2, 72),
        ry = Math.min(11, Math.max(6, w / 16))
      return [w, th + PAD_Y * 2 + ry * 2, ry]
    }
    if (shape === SH_STADIUM) {
      const h = Math.max(th + PAD_Y * 2, 34)
      return [tw + h * 0.45 + PAD_X * 1.7, h, 0]
    }
    if (shape === SH_DIAM)
      return [Math.max(tw * 1.45 + 26, 72), Math.max(th * 1.45 + 20, 52), 0]
    if (shape === SH_CIRCLE) {
      const d = Math.max(Math.hypot(tw, th) + 20, 46)
      return [d, d, 0]
    }
    if (shape === SH_SUB)
      return [
        Math.max(tw + PAD_X * 2 + 14, 72),
        Math.max(th + PAD_Y * 2, 36),
        0
      ]
    return [Math.max(tw + PAD_X * 2, 68), Math.max(th + PAD_Y * 2, 36), 0]
  },
  isHoriz = (dir) => dir === DIR_LR || dir === DIR_RL,
  isRev = (dir) => dir === DIR_BT || dir === DIR_RL

// Each edge belongs to the smallest scope containing both endpoints.
const scopePair = (src, dst) => {
    while (src.depth > dst.depth) src = src.parent
    while (dst.depth > src.depth) dst = dst.parent
    while (src.parent !== dst.parent) {
      src = src.parent
      dst = dst.parent
    }
    return [src, dst]
  },
  childAdd = (parent, box) => {
    box.parent = parent
    box.depth = parent.depth + 1
    box.idx = parent.item_li.length
    parent.item_li.push(box)
    return box
  },
  scopeNew = (dir, explicit = false) => ({
    dir,
    explicit,
    item_li: [],
    edge_li: [],
    top_li: [],
    depth: 0
  }),
  // Clear the fixed title before measuring the parent row. Only the
  // content moves when the node has no room for an incoming top port.
  topReserve = (group, leaf) => {
    let x = leaf.w / 2
    for (let box = leaf; box !== group; box = box.parent)
      x += box.x + (box.parent.inset || 0)
    const extra = group.title.w + TITLE_CLEAR - x
    if (extra > 0) {
      group.inset = (group.inset || 0) + extra
      group.w += extra
    }
    ;(leaf.title_li ??= []).push(group.title)
  },
  arrange = (scope) => {
    const { item_li, edge_li, dir, explicit } = scope,
      horiz = isHoriz(dir),
      main = horiz ? 'w' : 'h',
      cross = horiz ? 'h' : 'w',
      layer_li =
        explicit && !edge_li.length
          ? item_li.map((_, i) => [i])
          : rankScope(item_li.length, edge_li)
    if (isRev(dir)) layer_li.reverse()
    layer_li.forEach((row, i) => {
      for (const idx of row) item_li[idx].row = i
    })
    scope.last = layer_li.length - 1
    for (const e of edge_li) {
      e.horiz = horiz
      e.forward = e.a.row < e.b.row
      if (!horiz) {
        const leaf = e.forward ? e.dst : e.src
        for (let g = leaf.parent; g !== scope; g = g.parent) g.top_li.push(leaf)
      }
    }
    for (const box of item_li) if (!box.node) arrange(box)
    let breadth = 0
    const row_li = layer_li.map((row) => {
      let span = 0,
        width = 0
      for (const idx of row) {
        const box = item_li[idx]
        span = Math.max(span, box[main])
        width += box[cross]
      }
      width += (row.length - 1) * NODE_GAP
      breadth = Math.max(breadth, width)
      return {
        row,
        span,
        width,
        before: 0,
        after: 0,
        gap: edge_li.length ? RANK_GAP : NODE_GAP
      }
    })
    // Reserve a separate outside track for edges spanning intermediate ranks.
    // Turn inside the group when another local rank blocks the exit.
    const blocked = (leaf, outer, forward) =>
      leaf.parent === outer &&
      isHoriz(outer.dir) === horiz &&
      leaf.row !== (forward ? outer.last : 0)
    let gutter = 0
    for (const e of edge_li) {
      const { a, b, label_m } = e,
        first = Math.min(a.row, b.row),
        last = Math.max(a.row, b.row)
      e.early = blocked(e.src, a, e.forward)
      e.late = blocked(e.dst, b, !e.forward)
      if (last - first > 1 || e.early || e.late) {
        const half = label_m ? label_m[horiz ? 1 : 0] / 2 : 0
        e.track = gutter + half + TRACK_GAP
        gutter = e.track + half
        e.from_lane = row_li[first].after
        e.to_lane = row_li[last].before
        row_li[first].after += TRACK_GAP
        row_li[last].before += TRACK_GAP
      } else if (label_m) {
        const row = row_li[first]
        row.gap = Math.max(row.gap, label_m[horiz ? 0 : 1] + 32)
      }
    }
    const pad = scope.parent ? GROUP_PAD : 0,
      top = scope.parent ? scope.header + pad : 0
    let length = 0
    for (const row of row_li) {
      length += row.before
      row.start = length
      length += row.span + row.after
      if (row !== row_li.at(-1)) length += row.gap
    }
    scope.w = Math.max(
      (horiz ? length : breadth + gutter) + pad * 2,
      scope.title?.w || 0
    )
    scope.h = (horiz ? breadth + gutter : length) + top + pad
    const x0 = (scope.w - (horiz ? length : breadth + gutter)) / 2
    for (const { row, span, width, start } of row_li) {
      let pos = (breadth - width) / 2
      for (const idx of row) {
        const box = item_li[idx]
        if (horiz && box.node?.shape === SH_RECT) box.node.w = box.w = span
        const offset = start + (span - box[main]) / 2
        box.x = x0 + (horiz ? offset : pos)
        box.y = top + (horiz ? pos : offset)
        if (!box.node && (!horiz || row.length === 1))
          box.y = top + (horiz ? 0 : start)
        // Align single groups in a vertical stack without stretching nodes.
        if (!horiz && row.length === 1 && box.item_li) {
          box.inset = (box.inset || 0) + pos
          box.x = x0
          box.w = breadth
        }
        pos += box[cross] + NODE_GAP
      }
    }
    for (const leaf of scope.top_li) topReserve(scope, leaf)
    const origin = horiz ? x0 : top
    for (const e of edge_li) {
      const first = row_li[Math.min(e.a.row, e.b.row)],
        last = row_li[Math.max(e.a.row, e.b.row)],
        lo = origin + first.start + first.span,
        hi = origin + last.start
      if (e.track) e.track += breadth + (horiz ? top : x0)
      const a = lo + first.after - (e.from_lane || 0),
        b = hi - last.before + (e.to_lane || 0)
      e.enter = e.forward ? a : b
      e.exit = e.forward ? b : a
    }
  }

export const layoutGraph = ({
  dir,
  node_li,
  group_li,
  edge_li,
  class_map,
  style_map
}) => {
  const root = scopeNew(dir),
    scope_map = new Map([['', root]]),
    box_map = new Map(),
    node_out_li = [],
    group_out_li = [],
    edge_out_li = []
  for (const { id, label, parent, dir } of group_li) {
    const outer = scope_map.get(parent),
      box = childAdd(outer, scopeNew(dir < 0 ? outer.dir : dir, dir >= 0)),
      [w, h, line_li, line_h] = measureText(label, FONT_GROUP, true)
    box.header = h + TITLE_GAP
    box.title = { line_li, line_h, w: w + TITLE_INSET, h }
    scope_map.set(id, box)
  }
  for (const { id, label, parent, shape, cls_li } of node_li) {
    const [tw, th, line_li, line_h] = measureText(
        label,
        FONT_NODE,
        true,
        FONT_DETAIL
      ),
      [w, h, ry] = nodeSize(shape, tw, th),
      node = { id, shape, cls_li, w, h, ry, line_li, line_h }
    box_map.set(id, childAdd(scope_map.get(parent), { w, h, node }))
    node_out_li.push(node)
  }
  for (const [from, to, style, arrow_start, arrow_end, label] of edge_li) {
    if (from === to) continue
    const src = box_map.get(from),
      dst = box_map.get(to),
      [a, b] = scopePair(src, dst),
      label_m = label ? measureText(label, FONT_EDGE, true) : null,
      edge = { style, arrow_start, arrow_end, label_m }
    if (label_m) {
      label_m[0] += 14
      label_m[1] += 6
    }
    a.parent.edge_li.push({ a, b, src, dst, edge, label_m })
    edge_out_li.push(edge)
  }
  arrange(root)
  const route_li = [],
    flatten = (scope, x, y) => {
      for (const e of scope.edge_li) {
        if (e.track) e.track += e.horiz ? y : x
        e.enter += e.horiz ? x : y
        e.exit += e.horiz ? x : y
        e.src = e.src.node
        e.dst = e.dst.node
        route_li.push(e)
      }
      for (const box of scope.item_li) {
        const gx = x + box.x,
          gy = y + box.y
        if (box.node) {
          box.node.x = gx
          box.node.y = gy
          for (const title of box.title_li || [])
            box.node.top_min = Math.max(
              box.node.top_min ?? -1,
              (2 * (title.x + title.w + TITLE_CLEAR - gx)) / box.w - 1
            )
        } else {
          const { w, h, title, header } = box
          title.x = gx
          title.y = gy
          group_out_li.push({
            x: gx,
            y: gy + header,
            w,
            h: h - header,
            title,
            nested: scope !== root
          })
          flatten(box, gx + (box.inset || 0), gy)
        }
      }
    }
  flatten(root, MARGIN, MARGIN)
  const layout = {
    w: root.w + MARGIN * 2,
    h: root.h + MARGIN * 2,
    group_li: group_out_li,
    node_li: node_out_li,
    edge_li: edge_out_li,
    class_map,
    style_map
  }
  route(layout, route_li)
  return layout
}
