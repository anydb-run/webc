import {
  OTHER,
  WIDTH,
  HEIGHT,
  STROKE_GAP_MS,
  BOARD_MS,
  TICK_MS,
  TRACE_LIMIT
} from '../../Captcha3d/js/rule.js'

const ANCHOR = Math.min(24, TRACE_LIMIT),
  MIN_ANCHOR = 9,
  MAX_COORD = 127,
  // Points within this normalized range encode at shift=0 (finest 10-bit resolution).
  FINE_COORD = 1.99,
  HYSTERESIS = 1.05,
  // Restore the logical aspect ratio before scoring arc length of evicted strokes.
  stepLength = (a, b) =>
    Math.hypot((b[1] - a[1]) * WIDTH, (b[2] - a[2]) * HEIGHT),
  isFine = (x, y) => Math.abs(x) <= FINE_COORD && Math.abs(y) <= FINE_COORD,
  // Score completed candidates only. A drag outranks hover at either precision.
  strokeBest = (saved, points) => {
    if (points.length < MIN_ANCHOR) return saved
    let len = 0,
      fine = true
    for (let i = 0; i < points.length; ++i) {
      const pt = points[i]
      if (i) len += stepLength(points[i - 1], pt)
      fine &&= isFine(pt[1], pt[2])
    }
    const rank = (points[0][5] ? 2 : 0) + Number(fine)
    if (
      !saved ||
      rank > saved.rank ||
      (rank === saved.rank &&
        (points.length > saved.points.length ||
          (points.length === saved.points.length &&
            len > saved.len * HYSTERESIS)))
    )
      return { points, rank, len }
    return saved
  },
  sliceEnd = (pts, end) =>
    pts[pts.length - 1][0] <= end ? pts : pts.filter((pt) => pt[0] <= end),
  recentAt = (recent, cursor, i) => recent[(cursor + i) % TRACE_LIMIT],
  // Read backwards so only the retained points need storage.
  pointRead = (recent, cursor, target, end, head) => {
    const out = [],
      keep = TRACE_LIMIT - (head?.length ?? 0)
    let next
    for (let i = recent.length - 1; i >= 0 && out.length < keep; --i) {
      const [time, x, y, start, type] = recentAt(recent, cursor, i)
      if (time > end) continue
      if (type !== target) {
        if (next) next[3] = true
        continue
      }
      next = [end - time, x, y, start]
      out.push(next)
    }
    if (next) next[3] = true
    if (head) {
      for (let i = head.length - 1; i >= 0; --i) {
        const [time, x, y] = head[i]
        out.push([end - time, x, y, i === 0])
      }
    }
    return out.reverse()
  }

// Pure DOM-free sliding window buffer: keeps the latest full-resolution points
// plus one strongest evicted stroke per device, preferring active drags and
// fine-quantized (board-local) strokes over distant idle hover movement.
export default () => {
  const recent = [],
    anchor_li = []
  let cursor = 0,
    cand = [],
    ready_at,
    last = -Infinity,
    split = false
  const leave = () => {
      split = true
    },
    commit = () => {
      const type = cand[0][4]
      anchor_li[type] = strokeBest(anchor_li[type], cand)
      cand = []
    },
    evict = (pt) => {
      if (cand.length) {
        const prev = cand[cand.length - 1]
        if (
          pt[3] ||
          pt[4] !== prev[4] ||
          pt[5] !== prev[5] ||
          pt[0] - prev[0] > STROKE_GAP_MS
        )
          commit()
      }
      cand.push(pt)
      if (cand.length === ANCHOR) commit()
    },
    // Reject NaN/out-of-window/throttled timestamps before computing layout coords.
    accepts = (now) =>
      ready_at !== undefined &&
      now >= ready_at &&
      now - ready_at < BOARD_MS &&
      now - last >= TICK_MS,
    push = (now, x, y, type, active = false) => {
      if (!accepts(now)) return false
      if (
        !Number.isFinite(x) ||
        !Number.isFinite(y) ||
        Math.abs(x) > MAX_COORD ||
        Math.abs(y) > MAX_COORD
      ) {
        leave()
        return false
      }
      const point = [now, x, y, split, type, Number(active)]
      if (recent.length < TRACE_LIMIT) recent.push(point)
      else {
        evict(recent[cursor])
        recent[cursor] = point
        cursor = (cursor + 1) % TRACE_LIMIT
      }
      split = false
      last = now
      return true
    },
    kindInfer = (end) => {
      for (let i = recent.length - 1; i >= 0; --i) {
        const point = recentAt(recent, cursor, i)
        if (point[0] <= end && point[4] !== OTHER) return point[4]
      }
      if (cand.length && cand[0][0] <= end && cand[0][4] !== OTHER)
        return cand[0][4]
      let best = OTHER,
        latest = -Infinity
      for (let t = 1; t < anchor_li.length; ++t) {
        const saved = anchor_li[t]?.points
        if (!saved) continue
        for (let i = saved.length - 1; i >= 0; --i) {
          if (saved[i][0] <= end) {
            if (saved[i][0] > latest) {
              latest = saved[i][0]
              best = t
            }
            break
          }
        }
      }
      return best
    },
    anchorPick = (target, end) => {
      const saved = anchor_li[target]
      // The saved stroke always precedes the current candidate. If the
      // cutoff intersects it, no point in the candidate can be eligible.
      if (saved && saved.points.at(-1)[0] > end) {
        const head = sliceEnd(saved.points, end)
        return head.length >= MIN_ANCHOR ? head : undefined
      }
      if (cand[0]?.[4] !== target) return saved?.points
      return strokeBest(saved, sliceEnd(cand, end))?.points
    },
    reset = (at) => {
      cursor = 0
      recent.length = 0
      anchor_li.length = 0
      cand = []
      ready_at = at
      last = -Infinity
      split = true
    },
    capture = (kind, elapsed) => {
      if (ready_at === undefined) return [kind, 0, []]
      const end = ready_at + elapsed,
        target = kind === OTHER ? kindInfer(end) : kind,
        head = anchorPick(target, end)
      return [target, elapsed, pointRead(recent, cursor, target, end, head)]
    }
  return { reset, accepts, push, leave, capture }
}
