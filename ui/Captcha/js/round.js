import { $add, $attr, $span, $svg, $txt } from '../../dom/_.js'
import { strokePath } from '../../wgpu/geo/svgPath.js'
import { ROUND_COUNT } from '../../Captcha3d/js/rule.js'

export default () => {
  const badge = $span('CapRound'),
    frame = $svg('svg'),
    // Start at twelve o'clock so half the rounds end at the bottom centre.
    progress = strokePath(
      'M24 1H41a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6Z'
    ),
    slot = $span('CapSlot'),
    slash = $span('CapSlash'),
    total = $span(),
    showRound = (number) => {
      const digit = $span()
      // Keep only the current number in the live region during the roll.
      if (number > 1) $attr(digit, 'data-from', slot.textContent)
      $txt(digit, number)
      slot.replaceChildren(digit)
      progress.style.strokeDashoffset = 1 - number / ROUND_COUNT
      $attr(badge, 'data-last', number === ROUND_COUNT)
    }
  $attr(badge, 'role', 'status')
  $attr(badge, 'dir', 'ltr')
  $attr(frame, 'aria-hidden', 'true')
  $attr(frame, 'viewBox', '0 0 48 22')
  $add(frame, progress)
  $txt(slash, '/')
  $txt(total, ROUND_COUNT)
  $add(badge, frame, slot, slash, total)
  return [badge, showRound]
}
