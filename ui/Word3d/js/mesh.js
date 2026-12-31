import join from '../../wgpu/geo/strip.js'

export const UNIT = 16000

const { abs, ceil, hypot, max, min, round, sqrt } = Math,
  contour = (path, tolerance) => {
    const token_li = path.match(/[A-Za-z]|-?(?:\d*\.)?\d+/g),
      point_li = []
    let i = 0,
      x = 0,
      y = 0
    const next = () => {
      const val = token_li[i]
      ++i
      return val
    }
    while (i < token_li.length) {
      const op = next()
      if (op === 'Z') break
      if (op === 'Q') {
        const a = +next(),
          b = +next(),
          u = +next(),
          v = +next(),
          dx = u + x - 2 * a,
          dy = v + y - 2 * b,
          // A quarter of the second difference bounds the sagitta of a quadratic.
          count = ceil(sqrt(hypot(dx, dy) / (4 * tolerance)))
        for (let j = 1; j < count; ++j) {
          const t = j / count
          point_li.push([
            x + t * (2 * (a - x) + t * dx),
            y + t * (2 * (b - y) + t * dy)
          ])
        }
        x = u
        y = v
      } else if (op === 'H') x = +next()
      else if (op === 'V') y = +next()
      else if (op === 'L' || op === 'M') {
        x = +next()
        y = +next()
      } else throw Error('Unsupported wordmark command ' + op)
      point_li.push([x, y])
    }
    return point_li
  },
  cross = ([x, y, slope], h) => x + (h - y) * slope

// Sweep each letter separately. Continuous wall strips and merged face strips cut vertex count.
export default (path, [left, top, width, height]) => {
  const vertex_li = [],
    index_li = [],
    glyph_li = [],
    contours = [],
    pushV = (x, y, z, center) => {
      const k = vertex_li.length / 4
      vertex_li.push(round(x), y, z, center)
      return k
    }
  for (const segment of path.match(/M[^Z]+Z/g)) {
    let lo = UNIT,
      hi = 0
    const line = contour(segment, width / 3500).map(([x, y]) => {
        const u = round(((x - left) * UNIT) / width)
        lo = min(lo, u)
        hi = max(hi, u)
        return [u, round(((y - top) * UNIT) / height)]
      }),
      prev = glyph_li.at(-1)
    if (!prev || lo > prev.end)
      glyph_li.push({ end: hi, center: round((lo + hi) / 2), line_li: [line] })
    else {
      prev.end = max(prev.end, hi)
      prev.line_li.push(line)
    }
    const glyph = glyph_li.at(-1)
    contours.push([segment, glyph.center / UNIT, glyph.line_li.length > 1])
  }
  for (const { center, line_li } of glyph_li) {
    const level = new Set(),
      edge_li = []
    for (const line of line_li) {
      const pts = []
      let [px, py] = line.at(-1)
      for (const p of line) {
        if (p[0] === px && p[1] === py) continue
        pts.push(p)
        px = p[0]
        py = p[1]
      }
      const n = pts.length
      if (n < 2) continue
      // One closed triangle strip per contour; first-vertex provoking keeps flat edge shade.
      const first = vertex_li.length / 4
      join(index_li, first)
      for (let i = 0; i < n; ++i) {
        const [x, y] = pts[i],
          [u, v] = pts[(i + 1) % n]
        level.add(y)
        if (y !== v)
          edge_li.push([x, y, (u - x) / (v - y), min(y, v), max(y, v)])
        const dx = (u - x) * width,
          shade = 1 + round((200 * abs(dx)) / hypot(dx, (v - y) * height)),
          f = pushV(x, y, shade, center),
          b = pushV(x, y, -shade, center)
        index_li.push(f, b)
      }
      index_li.push(first, first + 1)
    }
    // Chain adjacent spans into monotone triangle strips and merge collinear trapezoids.
    const row_li = [...level].sort((a, b) => a - b),
      flush = (chain) => {
        join(index_li, vertex_li.length / 4)
        for (const [xl, xr, y] of chain.pts)
          index_li.push(pushV(xl, y, 0, center), pushV(xr, y, 0, center))
      }
    let open = []
    for (let i = 1; i < row_li.length; ++i) {
      const a = row_li[i - 1],
        b = row_li[i],
        mid = (a + b) / 2,
        active = edge_li.filter((e) => e[3] < mid && mid < e[4]),
        next_open = [],
        used = new Set()
      active.sort((l, r) => cross(l, mid) - cross(r, mid))
      for (let j = 0; j < active.length; j += 2) {
        const l = active[j],
          r = active[j + 1],
          xl_a = round(cross(l, a)),
          xr_a = round(cross(r, a)),
          xl_b = round(cross(l, b)),
          xr_b = round(cross(r, b))
        let match_idx = open.findIndex(
          (c, idx) => !used.has(idx) && c.l === l && c.r === r
        )
        if (match_idx >= 0) {
          const chain = open[match_idx]
          used.add(match_idx)
          chain.pts[chain.pts.length - 1] = [xl_b, xr_b, b]
          next_open.push(chain)
          continue
        }
        match_idx = open.findIndex((c, idx) => {
          if (used.has(idx)) return false
          const last = c.pts.at(-1)
          return last[0] === xl_a && last[1] === xr_a
        })
        if (match_idx >= 0) {
          const chain = open[match_idx]
          used.add(match_idx)
          chain.l = l
          chain.r = r
          chain.pts.push([xl_b, xr_b, b])
          next_open.push(chain)
          continue
        }
        next_open.push({
          l,
          r,
          pts: [
            [xl_a, xr_a, a],
            [xl_b, xr_b, b]
          ]
        })
      }
      for (let k = 0; k < open.length; ++k) if (!used.has(k)) flush(open[k])
      open = next_open
    }
    for (const chain of open) flush(chain)
  }
  if (!index_li.length || vertex_li.length / 4 > 0xffff)
    throw Error('Invalid wordmark geometry')
  return [new Int16Array(vertex_li), new Uint16Array(index_li), contours]
}
