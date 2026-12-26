import { MOBILE_MAX } from '../const.js'

const right = (rect) => rect[0] + rect[2]

export default (snap, w, h, local) => {
  const {
      actual,
      errors,
      mark_rect: mark,
      word_rect: word,
      card_rect: card
    } = snap,
    mobile = mark && word && w <= MOBILE_MAX,
    gap = mobile
      ? Math.max(word[0] - right(mark), mark[0] - right(word))
      : null,
    excess = mark && card && w > MOBILE_MAX ? right(mark) - right(card) : null
  if (snap.visibility === 'hidden') errors.push('Browser window hidden')
  if (excess > 1) errors.push('Stage extends beyond its container')
  if (local && !snap.instrumented) errors.push('Missing audit probe')
  if (actual[0] !== w || actual[1] !== h) errors.push('Viewport mismatch')
  if (snap.overflow_x > 0) errors.push('Horizontal overflow')
  if (
    snap.mark_ready === false ||
    snap.word_ready === false ||
    snap.svg_ready === false ||
    snap.gpu_stages?.some((s) => !s.ready)
  )
    errors.push('Stage not ready')
  if (gap < 0) errors.push('Overlapping mark and word')
  return {
    ...snap,
    mob_gap_px: gap,
    card_right_overflow_px: excess,
    ok: !errors.length
  }
}
