import pen, { writingSpan } from '../../wgpu/geo/pen.js'
import han from './han.js'

const LAST = 249,
  { max, min, round, atan2, PI } = Math

// Keep the reading order of the text node, even when visual boxes run backwards.
// Unguided scripts use a sweep around each grapheme without splitting its shape.
export default (data, width, height, glyphs, line, em, sx, rtl) => {
  const count = glyphs.length
  // Uncovered texels must not introduce early strokes during linear sampling.
  for (let k = 1; k < data.length; k += 4) data[k] = LAST
  for (let i = 0; i < count; ++i) {
    const [char, row, left, right] = glyphs[i],
      project = pen(han[char]),
      [offset, span] = writingSpan(i / count, (i + 1) / count),
      x0 = left * sx,
      x1 = right * sx,
      start = max(0, round(x0)),
      end = min(width, round(x1)),
      bottom = min(height, round((row + 1) * line)),
      top = (row + 0.5) * line - em / 2
    for (let y = round(row * line); y < bottom; ++y) {
      const v = (y + 0.5 - top) / em
      for (let x = start; x < end; ++x) {
        const k = (y * width + x) * 4
        if (data[k] < 48) continue
        const u = (x + 0.5 - x0) / (x1 - x0),
          t = project
            ? project(u, v)
            : 0.5 + atan2((rtl ? -1 : 1) * (0.5 - u), v - 0.5) / (2 * PI)
        data[k + 1] = LAST * (offset + span * t)
      }
    }
  }
}
