import { activeSwap, onOption } from './choice.js'
import {
  $a,
  $add,
  $attr,
  $clear,
  $get,
  $has,
  $join,
  $motionReduce,
  $toggle,
  $txt
} from './_.js'

const C_ACTIVE = 'A'

// Prefer a decoded fragment but allow literal percent signs in IDs.
export const anchorTarget = (id) => {
    if (id.includes('%')) {
      try {
        const target = document.getElementById(decodeURIComponent(id))
        if (target) return target
      } catch {
        // Malformed escapes can still match the raw ID.
      }
    }
    return document.getElementById(id)
  },
  // Move the reading position without competing with router scroll restoration.
  headingFocus = (title) => {
    if (!title) return
    title.tabIndex = -1
    title.focus({ preventScroll: true })
  },
  anchorScroll = (target) =>
    target?.scrollIntoView({
      behavior: $motionReduce()?.matches ? 'instant' : 'smooth',
      block: 'start'
    }),
  anchorMake = (cls, href, active, label = '') => {
    const el = $a($join(cls, active && C_ACTIVE))
    if (href) $attr(el, 'href', href)
    if (label) $txt(el, label)
    return el
  },
  // An href may select multiple links. Only consecutive index changes are local.
  anchorActive = (el_li, key, previous) => {
    const by_idx = typeof key === 'number'
    if (by_idx && typeof previous === 'number') {
      // Hydrated links may have been reordered since the last selection.
      const prev = el_li[previous]
      if (prev && $has(prev, C_ACTIVE)) return activeSwap(el_li, previous, key)
    }
    let first
    for (let i = 0; i < el_li.length; ++i) {
      const el = el_li[i],
        match = by_idx ? i === key : $get(el, 'href') === key
      $toggle(el, C_ACTIVE, match)
      if (match) first ??= el
    }
    return first
  },
  // Keep native navigation when there is no application handler.
  anchorPick = (select, onPick) =>
    onPick &&
    ((href, idx, label) => {
      select(idx)
      onPick(href, idx, label)
    }),
  // One delegated listener reads the live link even after a template patch.
  anchorList = (list, make, onPick, close) => {
    const init = (items) => {
        $clear(list)
        for (const item of items) $add(list, make(item))
      },
      pick = (idx, event) => {
        const el = list.children[idx]
        close?.()
        if (!onPick) return
        event.preventDefault()
        onPick($get(el, 'href'), idx, el.textContent)
      }
    return [init, onPick || close ? onOption(list, pick) : () => {}]
  }
