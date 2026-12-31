// Fixed-height lists keep no entries. For wrapped rows, a sparse Fenwick tree
// stores only deviations from the estimate and their partial sums.
export default (count, estimate, gap, prev_height) => {
  const height = new Map(),
    delta = new Map(),
    stride = estimate + gap,
    high_bit = 1 << (31 - Math.clz32(count)),
    position = (row) => {
      let top = row * stride
      if (!delta.size) return top
      for (let i = row; i > 0; i -= i & -i) top += delta.get(i) ?? 0
      return top
    },
    measure = (row, size) => {
      if (!size || row < 0 || row >= count) return
      const change = size - (height.get(row) ?? estimate)
      if (!change) return
      if (size === estimate) height.delete(row)
      else height.set(row, size)
      for (let i = row + 1; i <= count; i += i & -i) {
        const sum = (delta.get(i) ?? 0) + change
        if (sum) delta.set(i, sum)
        else delta.delete(i)
      }
    },
    rowAt = (top) => {
      if (!delta.size) return Math.min(count - 1, Math.floor(top / stride))
      let row = 0
      for (let step = high_bit; step; step >>>= 1) {
        const next = row + step
        if (next >= count) continue
        const span = step * stride + (delta.get(next) ?? 0)
        if (span <= top) {
          row = next
          top -= span
        }
      }
      return row
    }
  if (prev_height) for (const [row, size] of prev_height) measure(row, size)
  return { count, position, measure, rowAt, heights: () => height }
}
