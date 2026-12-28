// Duplicate both endpoints so no triangle spans two strips. Safari can
// silently discard the whole indexed draw when it encounters 0xffff.
export default (index_li, first, offset = index_li.length) => {
  if (!offset) return 0
  index_li[offset] = index_li[offset - 1]
  index_li[offset + 1] = first
  return offset + 2
}
