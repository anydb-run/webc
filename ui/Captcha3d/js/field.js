import { SEED_SIZE } from './rules.js'

export const seedRead = (field) =>
    new DataView(field.buffer, field.byteOffset, field.byteLength).getBigUint64(
      0,
      true
    ),
  // WebGPU consumes the interleaved coordinate blocks directly.
  verticesRead = (field) => field.subarray(SEED_SIZE)
