import sourceRange from '../Highlight/literal.js'

const WIDTH = 108,
  BEFORE = 24,
  boundary = (text, pos) => {
    const cc = text.charCodeAt(pos)
    return cc >= 0xdc00 && cc <= 0xdfff ? pos - 1 : pos
  }

// Only create snippets for mounted rows.
export default ({ line: { text, lower }, pos, length }) => {
  if (text.length <= WIDTH) return text.trim()
  const [start, end] = sourceRange(text, lower, pos, length),
    width = Math.max(WIDTH, end - start),
    from = boundary(
      text,
      Math.max(0, end - width, Math.min(start - BEFORE, text.length - width))
    ),
    to = boundary(text, Math.min(text.length, Math.max(end, from + width)))
  return (
    (from ? '…' : '') +
    text.slice(from, to).trim() +
    (to < text.length ? '…' : '')
  )
}
