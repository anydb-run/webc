import { word } from '../textSegment/_.js'

const REF = 100,
  FILL_TARGET = 0.992,
  FILL_LIMIT = 0.994,
  FILL_SAFE = 0.99,
  TAIL_MIN = 0.78

// Split text into natural line-break tokens, keeping punctuation attached to its word.
export const tokensOf = (text, lang) => {
  const clean = text.trim().replace(/\s+/g, ' ')
  if (!clean) return []
  if (clean.includes(' ')) return clean.split(' ')
  const parts = word(clean, lang)
  if (!parts) return [...clean]
  const out_li = []
  for (const { segment, isWordLike } of parts) {
    if (!isWordLike && out_li.length) out_li[out_li.length - 1] += segment
    else out_li.push(segment)
  }
  return out_li
}

// Find [font_size, line_count, min_fill] that best fills width with balanced lines.
export default (
  text,
  width,
  measure,
  min_size = 16,
  max_size = 26,
  max_lines = 4,
  lang = ''
) => {
  const tok_li = tokensOf(text, lang),
    n = tok_li.length
  if (!n || width <= 0) return [max_size, 0, 0]
  const sep = text.includes(' ') ? ' ' : '',
    join = (a, b) => tok_li.slice(a, b).join(sep),
    w_cache = new Map(),
    refW = (a, b) => {
      const key = a * (n + 1) + b
      let val = w_cache.get(key)
      if (val === undefined) {
        val = measure(join(a, b), REF)
        w_cache.set(key, val)
      }
      return val
    },
    max_l = Math.min(max_lines, n),
    dp = Array.from({ length: max_l + 1 }, () =>
      new Float64Array(n + 1).fill(Infinity)
    ),
    cut = Array.from({ length: max_l + 1 }, () => new Int16Array(n + 1))
  dp[0][0] = 0
  for (let l = 1; l <= max_l; ++l) {
    for (let i = l; i <= n; ++i) {
      let best = Infinity,
        best_j = l - 1
      for (let j = l - 1; j < i; ++j) {
        const prev = dp[l - 1][j]
        if (prev >= best) continue
        const cur = refW(j, i),
          peak = prev > cur ? prev : cur
        if (peak < best) {
          best = peak
          best_j = j
        }
      }
      dp[l][i] = best
      cut[l][i] = best_j
    }
  }
  let best_score = Infinity,
    best_res = [min_size, max_l, 0]
  for (let l = 1; l <= max_l; ++l) {
    const peak_ref = dp[l][n]
    if (!peak_ref || !Number.isFinite(peak_ref)) continue
    let size = (width * FILL_TARGET * REF) / peak_ref
    if (size < min_size) continue
    if (size > max_size) size = max_size
    const slice_li = []
    for (let k = l, idx = n; k >= 1; --k) {
      const prev = cut[k][idx]
      slice_li.push(join(prev, idx))
      idx = prev
    }
    slice_li.reverse()
    let actual_peak = 0
    for (const sl of slice_li) {
      const w = measure(sl, size)
      if (w > actual_peak) actual_peak = w
    }
    if (actual_peak > width * FILL_LIMIT) {
      size = Math.min(size, (size * width * FILL_SAFE) / actual_peak)
      if (size < min_size) continue
    }
    let sq_err = 0,
      min_fill = 1,
      last_fill = 0
    for (let k = 0; k < l; ++k) {
      const fill = Math.min(1, measure(slice_li[k], size) / width)
      sq_err += (1 - fill) * (1 - fill)
      if (fill < min_fill) min_fill = fill
      last_fill = fill
    }
    const short_tail = Math.max(0, TAIL_MIN - last_fill),
      score = sq_err / l + 3 * short_tail * short_tail + 0.03 * (l - 1)
    if (score < best_score) {
      best_score = score
      best_res = [+size.toFixed(2), l, +min_fill.toFixed(3)]
    }
  }
  return best_res
}
