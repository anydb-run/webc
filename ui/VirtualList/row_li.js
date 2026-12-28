// Fixed-height lists need no index. For wrapped rows, a sparse Fenwick tree
// stores only deviations from the estimate and their partial sums.
export default (count, estimate, gap) => {
  let delta, height
  const stride = estimate + gap,
    high_bit = 1 << (31 - Math.clz32(count)),
    position = (row) => {
      let top = row * stride
      if (!delta) return top
      for (let i = row; i > 0; i -= i & -i) top += delta.get(i) ?? 0
      return top
    },
    measure = (row, size) => {
      if (!size) return
      const change = size - (height?.get(row) ?? estimate)
      if (!change) return
      if (size === estimate) {
        height.delete(row)
        if (!height.size) {
          height = delta = null
          return
        }
      } else {
        height ??= new Map()
        delta ??= new Map()
        height.set(row, size)
      }
      for (let i = row + 1; i <= count; i += i & -i) {
        const sum = (delta.get(i) ?? 0) + change
        if (sum) delta.set(i, sum)
        else delta.delete(i)
      }
    },
    rowAt = (top) => {
      if (!delta) return Math.min(count - 1, Math.floor(top / stride))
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
  return { count, position, measure, rowAt }
}
