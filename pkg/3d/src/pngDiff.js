import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { inflateSync } from 'node:zlib'

const paeth = (a, b, c) => {
    const p = a + b - c,
      pa = Math.abs(p - a),
      pb = Math.abs(p - b),
      pc = Math.abs(p - c)
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c
  },
  // Minimal zero-dependency decoder for 8-bit RGB/RGBA PNGs emitted by Chrome and Safari.
  pngDecode = (buf) => {
    let width = 0,
      height = 0,
      channels = 0,
      pos = 8
    const idat_li = []
    while (pos < buf.length) {
      if (pos + 12 > buf.length) throw Error('Truncated PNG chunk header')
      const len = buf.readUInt32BE(pos),
        type = buf.toString('ascii', pos + 4, pos + 8)
      if (pos + 12 + len > buf.length)
        throw Error('Truncated PNG chunk: ' + type)
      const data = buf.subarray(pos + 8, pos + 8 + len)
      if (type === 'IHDR') {
        if (len < 13) throw Error('Invalid PNG IHDR length')
        width = data.readUInt32BE(0)
        height = data.readUInt32BE(4)
        const depth = data[8],
          color = data[9]
        if (width === 0 || height === 0)
          throw Error('Invalid PNG dimensions: ' + width + 'x' + height)
        if (depth !== 8 || (color !== 2 && color !== 6))
          throw Error(
            'Unsupported PNG format: depth=' + depth + ' color=' + color
          )
        channels = color === 6 ? 4 : 3
      } else if (type === 'IDAT') idat_li.push(data)
      else if (type === 'IEND') break
      pos += len + 12
    }
    if (!width || !height || !channels) throw Error('Missing PNG IHDR')
    const raw = inflateSync(Buffer.concat(idat_li)),
      stride = width * channels,
      out = new Uint8Array(height * stride)
    for (let y = 0; y < height; ++y) {
      const filter = raw[y * (stride + 1)],
        src = y * (stride + 1) + 1,
        dst = y * stride,
        prev = (y - 1) * stride
      for (let x = 0; x < stride; ++x) {
        const a = x >= channels ? out[dst + x - channels] : 0,
          b = y > 0 ? out[prev + x] : 0,
          c = y > 0 && x >= channels ? out[prev + x - channels] : 0,
          v = raw[src + x]
        let r = v
        if (filter === 1) r = v + a
        else if (filter === 2) r = v + b
        else if (filter === 3) r = v + ((a + b) >> 1)
        else if (filter === 4) r = v + paeth(a, b, c)
        out[dst + x] = r & 255
      }
    }
    return [width, height, channels, out]
  }

// Compare PNG screenshots in base_dir and next_dir without external image dependencies.
export default async (base_dir, next_dir) => {
  const row_li = []
  for (const file of readdirSync(base_dir)
    .filter((name) => name.endsWith('.png'))
    .sort()) {
    const ba = readFileSync(join(base_dir, file)),
      bb = readFileSync(join(next_dir, file))
    if (ba.equals(bb)) {
      row_li.push({ file, mae: 0, max_diff: 0, diff_px: 0, diff_pct: 0 })
      continue
    }
    const [w, h, ch, da] = pngDecode(ba),
      [w2, h2, ch2, db] = pngDecode(bb)
    if (w !== w2 || h !== h2 || ch !== ch2)
      throw Error('PNG size mismatch: ' + file)
    const n = w * h
    let sum = 0,
      max_diff = 0,
      diff_px = 0
    for (let i = 0; i < da.length; i += ch) {
      let pd = 0
      for (let c = 0; c < 3; ++c) {
        const d = Math.abs(da[i + c] - db[i + c])
        sum += d
        if (d > pd) pd = d
      }
      if (pd > max_diff) max_diff = pd
      if (pd > 2) ++diff_px
    }
    row_li.push({
      file,
      mae: +(sum / (n * 3)).toFixed(4),
      max_diff,
      diff_px,
      diff_pct: +((diff_px / n) * 100).toFixed(3)
    })
  }
  return row_li
}

export { pngDecode }
