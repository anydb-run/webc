import { $attr, $on, $toggle } from './_.js'

// Keep keyboard order and value lookup in sync for tabs and listboxes.
export const choiceIndex = (item_li) => {
    const index = new Map()
    item_li.forEach(([value], idx) => index.set(value, idx))
    return index
  },
  // Clear an old highlight and return the new element for viewport alignment.
  activeSwap = (items, previous, index) => {
    const prev = items[previous],
      next = items[index]
    if (prev && prev !== next) $toggle(prev, 'A', false)
    if (next) $toggle(next, 'A', true)
    return next
  },
  // Rebuild the index only when the list changes. Subsequent picks touch two rows.
  choiceBind = (list, onSelect, onMark) => {
    let index = new Map(),
      current = -1
    const mark = (idx, on) => {
        const el = list.children[idx]
        $toggle(el, 'A', on)
        $attr(el, 'aria-selected', String(on))
        onMark?.(el, on)
      },
      init = (item_li, value) => {
        index = choiceIndex(item_li)
        current = item_li.length ? (index.get(value) ?? 0) : -1
        item_li.forEach((_, idx) => mark(idx, idx === current))
        if (current >= 0) onSelect?.(item_li[current][0], current, -1)
      },
      select = (value) => {
        const next = index.get(value)
        if (next === undefined || next === current) return false
        const prev = current
        current = next
        mark(prev, false)
        mark(next, true)
        onSelect?.(value, next, prev)
        return true
      }
    return {
      init,
      select,
      get current() {
        return current
      }
    }
  },
  // One listener survives list replacements and accepts clicks on nested labels.
  onOption = (list, pick, evt = 'tap') =>
    $on(list, evt, (event) => {
      let item = event.target
      while (item && item !== list && item.parentNode !== list)
        item = item.parentNode
      if (item && item !== list)
        pick(Array.prototype.indexOf.call(list.children, item), event)
    })
