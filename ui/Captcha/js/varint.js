import { ERR_EOF, ERR_VARINT } from './const.js'

// Unsigned LEB128 varint helpers matching Rust codec
export const varintLen = (val) => {
    let len = 1,
      cur = val >>> 0
    while (cur >= 0x80) {
      cur >>>= 7
      ++len
    }
    return len
  },
  varintWrite = (buf, pos, val) => {
    let cur = val >>> 0,
      off = pos
    while (cur >= 0x80) {
      buf[off] = (cur & 0x7f) | 0x80
      cur >>>= 7
      ++off
    }
    buf[off] = cur
    return off + 1
  },
  varintRead = (buf, pos) => {
    const len = buf.length
    let val = 0,
      shift = 0
    for (let idx = 0; idx < 5; ++idx) {
      if (pos + idx >= len) throw [ERR_EOF, pos + idx]
      const byte = buf[pos + idx],
        low = byte & 0x7f
      if (idx === 4 && low > 0x0f) throw [ERR_VARINT, pos + idx]
      val |= low << shift
      if (byte < 0x80) {
        if (idx > 0 && byte === 0) throw [ERR_VARINT, pos + idx]
        return [val >>> 0, pos + idx + 1]
      }
      shift += 7
    }
    throw [ERR_VARINT, pos]
  }
