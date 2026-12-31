// Encode array of { size, buf } PNG images into a multi-resolution Windows ICO buffer
export const icoBuild = (img_li) => {
  const count = img_li.length,
    header_len = 6 + count * 16,
    total_len = img_li.reduce((acc, it) => acc + it.buf.length, header_len),
    out = Buffer.alloc(total_len)

  out.writeUInt16LE(0, 0)
  out.writeUInt16LE(1, 2)
  out.writeUInt16LE(count, 4)

  let offset = header_len
  img_li.forEach(({ size, buf }, idx) => {
    const dir_off = 6 + idx * 16,
      dim = size >= 256 ? 0 : size
    out.writeUInt8(dim, dir_off)
    out.writeUInt8(dim, dir_off + 1)
    out.writeUInt8(0, dir_off + 2)
    out.writeUInt8(0, dir_off + 3)
    out.writeUInt16LE(1, dir_off + 4)
    out.writeUInt16LE(32, dir_off + 6)
    out.writeUInt32LE(buf.length, dir_off + 8)
    out.writeUInt32LE(offset, dir_off + 12)
    buf.copy(out, offset)
    offset += buf.length
  })

  return out
}
