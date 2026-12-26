import { COUNT } from './motion.js'

const SEED_SIZE = 8,
  DATA = SEED_SIZE + COUNT,
  // Two particles of the same ship share a byte of Z and energy bits.
  unpack = (out, j, xy, yz, high) => {
    out[j] = (xy & 63) << 2
    out[j + 1] = ((xy >> 6) | ((yz & 15) << 2)) << 2
    out[j + 2] = ((yz >> 4) | ((high & 3) << 4)) << 2
    out[j + 3] = 63 + ((high >> 2) & 3) * 64
  }
export const POINTS = 256 * COUNT,
  FIELD_SIZE = DATA + (5 * POINTS) / 2,
  seedRead = (field) =>
    new DataView(field.buffer, field.byteOffset).getBigUint64(0, true),
  anglesRead = (field) =>
    Float32Array.from(
      field.subarray(SEED_SIZE, DATA),
      (v) => v * (Math.PI / 128)
    ),
  pointsRead = (field) => {
    const out = new Uint8Array(4 * POINTS)
    const stride = 4 * COUNT
    let i = DATA
    for (let base = 0; base < out.length; base += 2 * stride) {
      for (let j = base; j < base + stride; j += 4, i += 5) {
        const high = field[i + 4]
        unpack(out, j, field[i], field[i + 1], high)
        unpack(out, j + stride, field[i + 2], field[i + 3], high >> 4)
      }
    }
    return out
  }
