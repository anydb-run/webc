// Bit i consumes the next command value. Otherwise reuse the preceding value.
const bitmapSize = (ticks) => (ticks + 7) >>> 3

export const commandSize = (commands) => {
    let size = bitmapSize(commands.length) + 1
    for (let i = 1; i < commands.length && size < commands.length; ++i)
      if (commands[i] !== commands[i - 1]) ++size
    return Math.min(size, commands.length)
  },
  commandWrite = (out, pos, commands, bitmap) => {
    if (!bitmap) {
      out.set(commands, pos)
      return
    }
    let next = pos + bitmapSize(commands.length)
    for (let i = 0; i < commands.length; ++i) {
      if (i && commands[i] === commands[i - 1]) continue
      out[pos + (i >> 3)] |= 1 << (i & 7)
      out[next++] = commands[i]
    }
  },
  commandRead = (bytes, pos, ticks, bitmap) => {
    if (!bitmap) {
      if (pos + ticks > bytes.length) return
      return [bytes.subarray(pos, pos + ticks), pos + ticks]
    }
    let next = pos + bitmapSize(ticks)
    if (
      next >= bytes.length ||
      !(bytes[pos] & 1) ||
      (ticks & 7 && bytes[next - 1] >>> (ticks & 7))
    )
      return
    const commands = new Uint8Array(ticks)
    let value
    for (let i = 0; i < ticks; ++i) {
      if (bytes[pos + (i >> 3)] & (1 << (i & 7))) {
        if (next >= bytes.length || bytes[next] === value) return
        value = bytes[next++]
      }
      commands[i] = value
    }
    if (next - pos < ticks) return [commands, next]
  }
