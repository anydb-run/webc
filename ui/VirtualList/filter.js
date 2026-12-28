export const queryOf = (text) => text.normalize('NFKC').trim().toLowerCase()

// Appending to a normalized query can only remove matches. Compact indices
// in place so that the virtual window can still read the original rows.
export default (source, match) => {
  const hits = []
  let term = ''
  const at = (i) => source[term ? hits[i] : i],
    filter = (next) => {
      if (next === term) return term ? hits.length : source.length
      const narrow = term && next.startsWith(term)
      term = next
      if (!term) {
        hits.length = 0
        return source.length
      }
      const test = match(term),
        end = narrow ? hits.length : source.length
      let count = 0
      for (let i = 0; i < end; ++i) {
        const idx = narrow ? hits[i] : i
        if (test(source[idx], idx)) {
          hits[count] = idx
          ++count
        }
      }
      hits.length = count
      return count
    }
  return { at, filter }
}
