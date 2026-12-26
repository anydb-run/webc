import stripJoin from '../../wgpu/geo/strip.js'

// Bound the sagitta of a semicircle to 1/8 px at maximum resolution.
export const RADIUS = 27,
  DENSITY = 8,
  SEGMENTS =
    2 * Math.ceil(Math.PI / (4 * Math.acos(1 - 1 / (8 * RADIUS * DENSITY)))),
  // Use an exact integer stride between successive arc parameters.
  SCALE = SEGMENTS * Math.floor(32767 / (32 * SEGMENTS))

// Intersect both inset edges with the x=y symmetry axis.
const TIP = Math.hypot(43, 64) / (64 - 43),
  NOTCH = Math.hypot(48 - 43, 64 - 48) / (64 - 43),
  pack = (value) => Math.round(value * SCALE)

export default () => {
  const data = [],
    index_li = [],
    point = (x, y, z, part) => data.push(pack(x), pack(y), pack(z), part),
    // A quarter circle rolls the front into the wall. The back stays out of view.
    surface = (steps, radius, top, bottom, ring) => {
      let start = data.length / 4
      ring(radius, top)
      const size = data.length / 4 - start
      // Repeating the chord centre turns a fan into one strip.
      for (let i = 1; i < size - 1; ++i) index_li.push(start + i, start)
      index_li.push(start + size - 1)
      // Align the first bevel and each subsequent draw to four bytes.
      const front = index_li.length
      index_li.push(start + size - 1)
      const join = (inset, z) => {
        ring(inset, z)
        stripJoin(index_li, start + size)
        for (let i = 0; i <= size; ++i) {
          const j = start + (i % size)
          index_li.push(j + size, j)
        }
        start += size
      }
      for (let i = 1; i <= steps; ++i) {
        const a = (i * Math.PI) / (2 * steps)
        join(radius * (1 - Math.sin(a)), top - radius * (1 - Math.cos(a)))
      }
      join(0, bottom + radius / 2)
      join(radius / 2, bottom)
      return front
    },
    front = surface(2, 0.8, 3, -2, (d, z) => {
      const tip = -32 + TIP * d,
        ridge = 16 - NOTCH * d,
        scale = (ridge - tip) / 48,
        corner = tip + 43 * scale,
        top = tip + 64 * scale
      point(tip, tip, z, 0)
      point(corner, top, z, 0)
      point(ridge, ridge, z + 7, 0)
      point(top, corner, z, 0)
    }),
    split = index_li.length
  // The mirrored instances share one chord centre and a parameterized arc.
  surface(3, 1.2, 0, -6.5, (d, z) => {
    point(2, d, z, 1)
    for (let i = 0; i <= SEGMENTS; ++i) point((2 * i) / SEGMENTS - 1, d, z, 1)
  })
  return [new Int16Array(data), new Uint16Array(index_li), split, front]
}
