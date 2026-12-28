import { resolve } from 'node:path'
import write from '@3-/write'
import pack from '../pack.js'
import { sizeMeasure } from '../size.js'

export default async (file, out = '') => {
  const full = resolve(file),
    { default: source } = await import(full),
    packed = pack(source),
    [src_sz, out_sz] = await Promise.all([
      sizeMeasure(source),
      sizeMeasure(packed)
    ])
  if (out) write(resolve(out), packed)
  return {
    file: full,
    ratio_pct: +((out_sz.raw / src_sz.raw) * 100).toFixed(2),
    expanded: src_sz,
    packed: out_sz
  }
}
