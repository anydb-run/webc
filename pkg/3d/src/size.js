import { constants, brotliCompressSync, gzipSync } from 'node:zlib'

// Measure raw, gzip-9, and Brotli-11 byte sizes for text payloads.
export const sizeMeasure = async (text) => {
  const buf = Buffer.from(text)
  return {
    raw: buf.length,
    gz: gzipSync(buf, { level: 9 }).length,
    br: brotliCompressSync(buf, {
      params: { [constants.BROTLI_PARAM_QUALITY]: 11 }
    }).length
  }
}
