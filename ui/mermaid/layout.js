import {
  DIR_BT,
  DIR_LR,
  DIR_RL,
  FONT_EDGE,
  FONT_GROUP,
  FONT_NODE,
  GROUP_HDR,
  GROUP_PAD,
  MARGIN,
  NODE_GAP,
  PAD_X,
  PAD_Y,
  RANK_GAP,
  SH_CIRCLE,
  SH_CYL,
  SH_DIAM,
  SH_STADIUM,
  SH_SUB,
  SIDE_B,
  SIDE_L,
  SIDE_R,
  SIDE_T
} from './const.js'
import { edgeGeom, evalBezier, rankScope, sampleCurve } from './graph.js'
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
  isRev = (dir) => dir === DIR_BT || dir === DIR_RL,
  sidePt = (box, side, frac) => {
    const cy = box.y + box.h / 2
    if (side === SIDE_T) return [box.x + box.w * frac, box.y]
    if (side === SIDE_B) return [box.x + box.w * frac, box.y + box.h]
    if (side === SIDE_L) return [box.x, box.y + box.h * frac]
    return [box.x + box.w, cy + box.h * (frac - 0.5)]
  },
  pickSides = (src, dst, dir) => {
    const scx = src.x + src.w / 2,
      scy = src.y + src.h / 2,
      dcx = dst.x + dst.w / 2,
      dcy = dst.y + dst.h / 2,
      dx = dcx - scx,
      dy = dcy - scy,
      gap_x = Math.max(0, Math.abs(dx) - (src.w + dst.w) / 2),
      gap_y = Math.max(0, Math.abs(dy) - (src.h + dst.h) / 2)
    if (isHoriz(dir)) {
      if (gap_x > 0 && gap_x >= gap_y)
        return dx >= 0 ? [SIDE_R, SIDE_L] : [SIDE_L, SIDE_R]
      if (gap_y > 0) return dy >= 0 ? [SIDE_B, SIDE_T] : [SIDE_T, SIDE_B]
      return dx >= 0 ? [SIDE_R, SIDE_L] : [SIDE_L, SIDE_R]
    }
    if (gap_y > 0) return dy >= 0 ? [SIDE_B, SIDE_T] : [SIDE_T, SIDE_B]
    if (gap_x > 0) return dx >= 0 ? [SIDE_R, SIDE_L] : [SIDE_L, SIDE_R]
    return dy >= 0 ? [SIDE_B, SIDE_T] : [SIDE_T, SIDE_B]
  },
  hitRect = (ax, ay, aw, ah, bx, by, bw, bh, pad = 4) =>
    ax - aw / 2 < bx + bw + pad &&
    ax + aw / 2 > bx - pad &&
    ay - ah / 2 < by + bh + pad &&
    ay + ah / 2 > by - pad,
  // Detect same-row horizontal edges that skip across a middle node box.
  findArch = (src, dst, node_li, arch_idx) => {
    const sy = src.y + src.h / 2,
      dy = dst.y + dst.h / 2
    if (Math.abs(sy - dy) > Math.max(src.h, dst.h) * 0.65) return null
    const min_x = Math.min(src.x + src.w, dst.x + dst.w),
      max_x = Math.max(src.x, dst.x)
    if (max_x <= min_x) return null
    let top = Infinity,
      bot = -Infinity,
      hit = false
    for (const n of node_li) {
      if (n === src || n === dst) continue
      const ny = n.y + n.h / 2
      if (Math.abs(ny - sy) > Math.max(src.h, n.h) * 0.85) continue
      if (n.x + n.w <= min_x || n.x >= max_x) continue
      hit = true
      if (n.y < top) top = n.y
      if (n.y + n.h > bot) bot = n.y + n.h
    }
    if (!hit) return null
    return arch_idx % 2 === 0 ? top - 34 : bot + 34
  },
  // Score candidate points along each edge's own curve to avoid nodes, labels, and other edge crossings.
  LABEL_T_LI = [0.5, 0.36, 0.64, 0.28, 0.72, 0.22, 0.78],
  resolveLabels = (edge_li, node_li, bez_li) => {
    const sample_li = bez_li.map((b) => sampleCurve(b, 16)),
      placed_li = [],
      boxHitsEdge = (cx, cy, pw, ph, self_idx) => {
        const hw = pw / 2 + 5,
          hh = ph / 2 + 5
        let hits = 0
        for (let j = 0; j < sample_li.length; ++j) {
          if (j === self_idx) continue
          for (const [px, py] of sample_li[j]) {
            if (Math.abs(px - cx) <= hw && Math.abs(py - cy) <= hh) {
              ++hits
              break
            }
          }
        }
        return hits
      },
      scoreAt = (cx, cy, pw, ph, t, self_idx) => {
        let cost = Math.abs(t - 0.5) * 40
        for (const n of node_li)
          if (hitRect(cx, cy, pw, ph, n.x, n.y, n.w, n.h, 4)) cost += 1000
        for (const p of placed_li)
          if (hitRect(cx, cy, pw, ph, p[0], p[1], p[2], p[3], 5)) cost += 1000
        return cost + boxHitsEdge(cx, cy, pw, ph, self_idx) * 250
      }
    for (let i = 0; i < edge_li.length; ++i) {
      const e = edge_li[i]
      if (!e.label_m) continue
      const pw = e.label_m[0] + 12,
        ph = e.label_m[1] + 4,
        bez = bez_li[i]
      let best_x = e.mx,
        best_y = e.my,
        best_cost = Infinity
      for (const t of LABEL_T_LI) {
        const [cx, cy] = evalBezier(bez, t),
          cost = scoreAt(cx, cy, pw, ph, t, i)
        if (cost < best_cost) {
          best_cost = cost
          best_x = cx
          best_y = cy
          if (cost === 0) break
        }
      }
      e.mx = best_x
      e.my = best_y
      if (best_cost >= 1000) {
        const step = ph + 5,
          base_y = best_y
        for (let k = 1; k <= 6; ++k) {
          if (scoreAt(best_x, base_y - k * step, pw, ph, 0.5, i) < 1000) {
            e.my = base_y - k * step
            break
          }
          if (scoreAt(best_x, base_y + k * step, pw, ph, 0.5, i) < 1000) {
            e.my = base_y + k * step
            break
          }
        }
      }
      placed_li.push([e.mx - pw / 2, e.my - ph / 2, pw, ph])
    }
  }

export const layoutGraph = (parsed) => {
  const { dir, node_li, node_map, edge_li, group_li } = parsed,
    group_map = new Map(),
    child_nodes = new Map(),
    child_groups = new Map(),
    metric_map = new Map(),
    group_metric = new Map()
  for (const g of group_li) group_map.set(g.id, g)
  for (const n of node_li) {
    const m = measureText(n.label, FONT_NODE, true),
      [w, h, ry] = nodeSize(n.shape, m[0], m[1])
    metric_map.set(n.id, [w, h, ry, m[2], m[3]])
    const key = n.parent || ''
    if (!child_nodes.has(key)) child_nodes.set(key, [])
    child_nodes.get(key).push(n.id)
  }
  for (const g of group_li) {
    group_metric.set(g.id, measureText(g.label, FONT_GROUP, true))
    const key = g.parent || ''
    if (!child_groups.has(key)) child_groups.set(key, [])
    child_groups.get(key).push(g.id)
  }

  const ancestorIn = (node_id, scope_id) => {
      let cur = node_map.get(node_id)?.parent || ''
      if (cur === scope_id) return node_id
      let prev = ''
      for (let hops = 0; cur && hops < 64; ++hops) {
        if (cur === scope_id) return prev
        prev = cur
        cur = group_map.get(cur)?.parent || ''
      }
      return !scope_id && prev ? prev : null
    },
    layoutScope = (scope_id, scope_dir) => {
      const sub_li = child_groups.get(scope_id) || [],
        leaf_li = child_nodes.get(scope_id) || [],
        item_li = [],
        item_box = new Map()
      for (const gid of sub_li) {
        const g = group_map.get(gid),
          gd = g.dir >= 0 ? g.dir : scope_dir,
          res = layoutScope(gid, gd)
        item_li.push(gid)
        item_box.set(gid, { is_group: true, w: res.w, h: res.h, res })
      }
      for (const nid of leaf_li) {
        const [w, h] = metric_map.get(nid)
        item_li.push(nid)
        item_box.set(nid, { is_group: false, w, h })
      }
      if (!item_li.length) return { w: 80, h: 40, place_li: [] }

      const pair_li = [],
        pair_set = new Set()
      for (const [u_id, v_id] of edge_li) {
        const a = ancestorIn(u_id, scope_id),
          b = ancestorIn(v_id, scope_id)
        if (!a || !b || a === b) continue
        const key = a + '\0' + b
        if (pair_set.has(key)) continue
        pair_set.add(key)
        pair_li.push([a, b])
      }

      const has_explicit_dir = scope_id && group_map.get(scope_id).dir >= 0,
        layer_li =
          has_explicit_dir && !pair_li.length
            ? item_li.map((_, idx) => [idx])
            : rankScope(item_li, pair_li),
        horiz = isHoriz(scope_dir),
        rev = isRev(scope_dir),
        row_span_li = [],
        row_cross_li = []
      let max_cross = 0
      for (const row of layer_li) {
        let span = 0,
          cross = 0
        for (let i = 0; i < row.length; ++i) {
          const box = item_box.get(item_li[row[i]]),
            main_s = horiz ? box.w : box.h,
            cross_s = horiz ? box.h : box.w
          if (main_s > span) span = main_s
          cross += cross_s + (i > 0 ? NODE_GAP : 0)
        }
        row_span_li.push(span)
        row_cross_li.push(cross)
        if (cross > max_cross) max_cross = cross
      }

      let total_main = 0
      for (let r = 0; r < layer_li.length; ++r)
        total_main += row_span_li[r] + (r > 0 ? RANK_GAP : 0)

      const place_li = [],
        pad_l = scope_id ? GROUP_PAD : 0,
        pad_t = scope_id ? GROUP_HDR + GROUP_PAD * 0.55 : 0,
        pad_r = scope_id ? GROUP_PAD : 0,
        pad_b = scope_id ? GROUP_PAD : 0,
        hdr_min = scope_id
          ? group_metric.get(scope_id)[0] + GROUP_PAD * 2 + 12
          : 0,
        inner_w = horiz ? total_main : max_cross,
        inner_h = horiz ? max_cross : total_main,
        outer_w = Math.max(inner_w + pad_l + pad_r, hdr_min),
        outer_h = inner_h + pad_t + pad_b,
        extra_x = (outer_w - pad_l - pad_r - inner_w) / 2
      let cursor = 0
      for (let r = 0; r < layer_li.length; ++r) {
        const idx = rev ? layer_li.length - 1 - r : r,
          row = layer_li[idx],
          span = row_span_li[idx]
        let cross_cur = (max_cross - row_cross_li[idx]) / 2
        for (const item_idx of row) {
          const id = item_li[item_idx],
            box = item_box.get(id),
            main_s = horiz ? box.w : box.h,
            cross_s = horiz ? box.h : box.w,
            main_pos = cursor + (span - main_s) / 2,
            x = pad_l + extra_x + (horiz ? main_pos : cross_cur),
            y = pad_t + (horiz ? cross_cur : main_pos)
          place_li.push([id, x, y, box])
          cross_cur += cross_s + NODE_GAP
        }
        cursor += span + RANK_GAP
      }
      return { w: outer_w, h: outer_h, place_li }
    },
    root = layoutScope('', dir),
    node_out_li = [],
    group_out_li = [],
    box_map = new Map(),
    flatten = (res, ox, oy) => {
      for (const [id, lx, ly, box] of res.place_li) {
        const gx = ox + lx,
          gy = oy + ly
        if (box.is_group) {
          const g = group_map.get(id),
            gm = group_metric.get(id)
          group_out_li.push({
            x: gx,
            y: gy,
            w: box.w,
            h: box.h,
            line_li: gm[2],
            line_h: gm[3]
          })
          flatten(box.res, gx, gy)
        } else {
          const n = node_map.get(id),
            m = metric_map.get(id),
            item = {
              id,
              shape: n.shape,
              x: gx,
              y: gy,
              w: box.w,
              h: box.h,
              ry: m[2],
              line_li: m[3],
              line_h: m[4],
              cls_li: n.cls_li
            }
          node_out_li.push(item)
          box_map.set(id, item)
        }
      }
    }

  flatten(root, MARGIN, MARGIN)

  const port_map = new Map(),
    edge_meta_li = [],
    addPort = (id, side, slot) => {
      let bucket = port_map.get(id)
      if (!bucket) {
        bucket = [[], [], [], []]
        port_map.set(id, bucket)
      }
      bucket[side].push(slot)
    }
  let arch_idx = 0
  for (let i = 0; i < edge_li.length; ++i) {
    const [from, to, style, arrow_start, arrow_end, label] = edge_li[i],
      src = box_map.get(from),
      dst = box_map.get(to)
    if (!src || !dst || from === to) continue
    const arch_y = findArch(src, dst, node_out_li, arch_idx),
      [s_side, e_side] =
        arch_y !== null
          ? arch_y < src.y
            ? [SIDE_T, SIDE_T]
            : [SIDE_B, SIDE_B]
          : pickSides(src, dst, dir)
    if (arch_y !== null) ++arch_idx
    const meta = {
      style,
      arrow_start,
      arrow_end,
      label,
      src,
      dst,
      s_side,
      e_side,
      arch_y,
      s_frac: 0.5,
      e_frac: 0.5
    }
    edge_meta_li.push(meta)
    addPort(from, s_side, [meta, 0, dst])
    addPort(to, e_side, [meta, 1, src])
  }
  for (const bucket of port_map.values()) {
    for (let side = 0; side < 4; ++side) {
      const slot_li = bucket[side]
      if (slot_li.length <= 1) continue
      const use_x = side === SIDE_T || side === SIDE_B
      slot_li.sort((a, b) =>
        use_x
          ? a[2].x + a[2].w / 2 - (b[2].x + b[2].w / 2)
          : a[2].y + a[2].h / 2 - (b[2].y + b[2].h / 2)
      )
      const count = slot_li.length,
        spread = count === 2 ? 0.34 : 0.58
      for (let i = 0; i < count; ++i) {
        const frac = 0.5 - spread / 2 + (spread * i) / (count - 1)
        if (slot_li[i][1] === 0) slot_li[i][0].s_frac = frac
        else slot_li[i][0].e_frac = frac
      }
    }
  }

  const bez_li = [],
    edge_out_li = edge_meta_li.map((m) => {
      const [sx, sy] = sidePt(m.src, m.s_side, m.s_frac),
        [ex, ey] = sidePt(m.dst, m.e_side, m.e_frac),
        [d, mx, my, edx, edy, sdx, sdy, bez] = edgeGeom(
          sx,
          sy,
          m.s_side,
          ex,
          ey,
          m.e_side,
          m.arch_y
        ),
        label_m = m.label ? measureText(m.label, FONT_EDGE, false) : null
      bez_li.push(bez)
      return {
        style: m.style,
        arrow_start: m.arrow_start,
        arrow_end: m.arrow_end,
        d,
        sx,
        sy,
        ex,
        ey,
        sdx,
        sdy,
        edx,
        edy,
        mx,
        my,
        label_m
      }
    })

  resolveLabels(edge_out_li, node_out_li, bez_li)

  return {
    w: root.w + MARGIN * 2,
    h: root.h + MARGIN * 2,
    group_li: group_out_li,
    node_li: node_out_li,
    edge_li: edge_out_li,
    class_map: parsed.class_map,
    style_map: parsed.style_map
  }
}
