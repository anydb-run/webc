import { LEAD, SIDE_B, SIDE_L, SIDE_T } from './const.js'

const HANDLE = 0.55,
  sideVec = (side) => {
    if (side === SIDE_T) return [0, -1]
    if (side === SIDE_B) return [0, 1]
    if (side === SIDE_L) return [-1, 0]
    return [1, 0]
  }

export const evalBezier = (b, t) => {
    const u = 1 - t,
      u2 = u * u,
      t2 = t * t,
      w0 = u2 * u,
      w1 = 3 * u2 * t,
      w2 = 3 * u * t2,
      w3 = t2 * t
    return [
      w0 * b[0] + w1 * b[2] + w2 * b[4] + w3 * b[6],
      w0 * b[1] + w1 * b[3] + w2 * b[5] + w3 * b[7]
    ]
  },
  sampleCurve = (b, steps = 14) => {
    const out_li = []
    for (let i = 1; i < steps; ++i) out_li.push(evalBezier(b, i / steps))
    return out_li
  },
  fmt = (v) => (Math.round(v * 10) / 10).toString(),
  // Compact Sugiyama DAG ranker & barycenter crossing minimizer (reusable across diagram types).
  rankScope = (item_id_li, pair_li) => {
    const idx_map = new Map()
    item_id_li.forEach((id, idx) => idx_map.set(id, idx))
    const n = item_id_li.length,
      adj = Array.from({ length: n }, () => []),
      state = new Uint8Array(n),
      dag_li = []
    for (const [u_id, v_id] of pair_li) {
      const u = idx_map.get(u_id),
        v = idx_map.get(v_id)
      if (u === undefined || v === undefined || u === v) continue
      adj[u].push(v)
    }
    const dfs = (u) => {
      state[u] = 1
      for (const v of adj[u]) {
        if (state[v] === 1) continue
        dag_li.push([u, v])
        if (state[v] === 0) dfs(v)
      }
      state[u] = 2
    }
    for (let i = 0; i < n; ++i) if (state[i] === 0) dfs(i)
    const rank = new Int32Array(n)
    for (let iter = 0; iter < n; ++iter) {
      let moved = false
      for (const [u, v] of dag_li) {
        if (rank[v] < rank[u] + 1) {
          rank[v] = rank[u] + 1
          moved = true
        }
      }
      if (!moved) break
    }
    let max_rank = 0
    for (let i = 0; i < n; ++i) if (rank[i] > max_rank) max_rank = rank[i]
    const layer_li = Array.from({ length: max_rank + 1 }, () => [])
    for (let i = 0; i < n; ++i) layer_li[rank[i]].push(i)
    const pred = Array.from({ length: n }, () => []),
      succ = Array.from({ length: n }, () => [])
    for (const [u, v] of dag_li) {
      succ[u].push(v)
      pred[v].push(u)
    }
    const order = new Int32Array(n),
      syncOrder = () => {
        for (const row of layer_li)
          row.forEach((id, pos) => {
            order[id] = pos
          })
      },
      sortBy = (row, nb) => {
        const key_li = row.map((id, pos) => {
          const list = nb[id]
          if (!list.length) return [id, pos]
          let sum = 0
          for (const other of list) sum += order[other]
          return [id, sum / list.length]
        })
        key_li.sort((a, b) => a[1] - b[1])
        for (let k = 0; k < row.length; ++k) row[k] = key_li[k][0]
      }
    syncOrder()
    for (let pass = 0; pass < 4; ++pass) {
      for (let r = 1; r < layer_li.length; ++r) {
        sortBy(layer_li[r], pred)
        syncOrder()
      }
      for (let r = layer_li.length - 2; r >= 0; --r) {
        sortBy(layer_li[r], succ)
        syncOrder()
      }
    }
    return layer_li
  },
  // Smooth cubic Bézier connector with straight lead-in/out segments before arrowheads.
  edgeGeom = (sx, sy, s_side, ex, ey, e_side, arch_y = null) => {
    if (arch_y !== null) {
      const bez = [sx, sy, sx, arch_y, ex, arch_y, ex, ey],
        d =
          'M' +
          fmt(sx) +
          ',' +
          fmt(sy) +
          'C' +
          fmt(sx) +
          ',' +
          fmt(arch_y) +
          ' ' +
          fmt(ex) +
          ',' +
          fmt(arch_y) +
          ' ' +
          fmt(ex) +
          ',' +
          fmt(ey),
        [mx, my] = evalBezier(bez, 0.5),
        dir_y = arch_y < sy ? -1 : 1
      return [d, mx, my, 0, -dir_y, 0, dir_y, bez]
    }
    const [sdx, sdy] = sideVec(s_side),
      [edx, edy] = sideVec(e_side),
      dist = Math.hypot(ex - sx, ey - sy),
      lead = Math.min(LEAD, dist * 0.2),
      lx0 = sx + sdx * lead,
      ly0 = sy + sdy * lead,
      lx1 = ex + edx * lead,
      ly1 = ey + edy * lead
    let h
    if (Math.abs(s_side - e_side) === 2)
      h = Math.max(18, Math.hypot(lx1 - lx0, ly1 - ly0) * HANDLE * 0.65)
    else if (s_side === e_side) h = 26
    else h = Math.max(20, dist * 0.42)
    const c1x = lx0 + sdx * h,
      c1y = ly0 + sdy * h,
      c2x = lx1 + edx * h,
      c2y = ly1 + edy * h,
      bez = [lx0, ly0, c1x, c1y, c2x, c2y, lx1, ly1],
      d =
        'M' +
        fmt(sx) +
        ',' +
        fmt(sy) +
        'L' +
        fmt(lx0) +
        ',' +
        fmt(ly0) +
        'C' +
        fmt(c1x) +
        ',' +
        fmt(c1y) +
        ' ' +
        fmt(c2x) +
        ',' +
        fmt(c2y) +
        ' ' +
        fmt(lx1) +
        ',' +
        fmt(ly1) +
        'L' +
        fmt(ex) +
        ',' +
        fmt(ey),
      [mx, my] = evalBezier(bez, 0.5)
    return [d, mx, my, -edx, -edy, -sdx, -sdy, bez]
  }
