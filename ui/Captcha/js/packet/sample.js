import { LONG, MIN_DT } from '../../../Captcha3d/js/rules.js'

const BASE = 256,
  MASK = 1023

export const samplePlan = (points, elapsed) => {
    let extent = 0,
      prev = elapsed,
      size = 4 * points.length
    for (let i = 0; i < points.length; ++i) {
      const [age, x, y] = points[i],
        time = Math.floor(age),
        dt = prev - time
      if (!(time >= 0 && dt >= (i ? MIN_DT : 0))) return
      if (dt >= LONG) ++size
      extent = Math.max(extent, Math.abs(x), Math.abs(y))
      prev = time
    }
    const shift = Math.max(0, Math.ceil(Math.log2((extent * BASE) / 511)))
    if (shift <= 7) return [size, shift]
  },
  sampleWrite = (view, pos, points, elapsed, shift) => {
    const scale = BASE / (1 << shift)
    let prev = elapsed
    for (const [age, x, y, split] of points) {
      const time = Math.floor(age),
        dt = prev - time,
        stamp = dt < LONG ? dt : LONG + (dt >>> 8)
      view.setUint32(
        pos,
        (Math.round(x * scale) & MASK) |
          ((Math.round(y * scale) & MASK) << 10) |
          (stamp << 20) |
          (split ? 0x80000000 : 0),
        true
      )
      pos += 4
      if (dt >= LONG) view.setUint8(pos++, dt)
      prev = time
    }
  },
  sampleRead = (view, pos, n, elapsed, shift) => {
    const unit = (1 << shift) / BASE,
      points = []
    let age = elapsed
    for (let i = 0; i < n; ++i) {
      if (pos + 4 > view.byteLength) return
      const word = view.getUint32(pos, true)
      pos += 4
      let dt = (word >>> 20) & 2047
      if (dt >= LONG) {
        if (pos === view.byteLength) return
        dt = ((dt - LONG) << 8) | view.getUint8(pos++)
        if (dt < LONG) return
      }
      age -= dt
      if (age < 0 || (i && dt < MIN_DT)) return
      points.push([
        age,
        ((word << 22) >> 22) * unit,
        ((word << 12) >> 22) * unit,
        word >= 0x80000000
      ])
    }
    if (pos === view.byteLength) return points
  }
