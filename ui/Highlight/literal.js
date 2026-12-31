// Case conversion can expand a character, e.g. capital dotted I.
export default (text, lower, start, length) => {
  const end = start + length
  if (text.length === lower.length) return [start, end]
  let offset = 0,
    folded = 0,
    from = 0
  for (const ch of text) {
    if (folded <= start) from = offset
    offset += ch.length
    folded += ch.toLowerCase().length
    if (folded >= end) break
  }
  return [from, offset]
}
