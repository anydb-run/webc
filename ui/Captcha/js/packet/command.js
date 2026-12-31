// Bit i consumes the next command value. Otherwise reuse the preceding value.
const bitmapSize = (ticks) => (ticks + 7) >>> 3

export const commandSize = (command_li) => {
    let size = bitmapSize(command_li.length) + 1
    for (let i = 1; i < command_li.length && size < command_li.length; ++i)
      if (command_li[i] !== command_li[i - 1]) ++size
    return Math.min(size, command_li.length)
  },
  commandWrite = (out, pos, command_li, bitmap) => {
    if (!bitmap) {
      out.set(command_li, pos)
      return
    }
    let next = pos + bitmapSize(command_li.length)
    for (let i = 0; i < command_li.length; ++i) {
      if (i && command_li[i] === command_li[i - 1]) continue
      out[pos + (i >> 3)] |= 1 << (i & 7)
      out[next] = command_li[i]
      ++next
    }
  }
