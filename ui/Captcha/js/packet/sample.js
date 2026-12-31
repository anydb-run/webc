import { LONG, MIN_DT } from '../../../Captcha3d/js/rule.js'

const BASE = 256,
  MASK = 1023

export const samplePlan = (point_li, elapsed) => {
    let extent = 0,
      prev = elapsed,
      size = 4 * point_li.length
    for (let i = 0; i < point_li.length; ++i) {
      const [age, x, y] = point_li[i],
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
  sampleWrite = (view, pos, point_li, elapsed, shift) => {
    const scale = BASE / (1 << shift)
    let prev = elapsed
    for (const [age, x, y, split] of point_li) {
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
      if (dt >= LONG) {
        view.setUint8(pos, dt)
        ++pos
      }
      prev = time
    }
  }
