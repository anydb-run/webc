import filterList, { queryOf } from '../VirtualList/filter.js'
import { choiceIndex } from '../dom/choice.js'

const CACHE = new WeakMap()

// Normalize the searchable fields once when the caller replaces the labels.
export const searchable = ([value, label, meta = '', alias_li = []]) => [
    value,
    label,
    meta,
    queryOf(label),
    [queryOf(meta), ...alias_li.map(queryOf)]
  ],
  prepare = (source) => {
    const cached = CACHE.get(source)
    if (cached) return cached
    const item_li = source.map(searchable),
      data = [item_li, choiceIndex(item_li)]
    // A frozen outer array alone does not protect labels or aliases from edits.
    if (
      Object.isFrozen(source) &&
      source.every((row) => Object.isFrozen(row) && Object.isFrozen(row[3]))
    )
      CACHE.set(source, data)
    return data
  },
  optionIndex = (item_li) =>
    filterList(item_li, (term) => ([, , , name, prefix_li]) => {
      if (name.includes(term)) return true
      for (const prefix of prefix_li) if (prefix.startsWith(term)) return true
      return false
    }),
  // Prefer the current country when several options share an exact dial code.
  matchIndex = (at, size, selected, term) => {
    const exact = ([, , , name, prefix_li]) =>
        name === term || prefix_li.includes(term),
      keep = exact(selected)
    for (let i = 0; i < size; ++i) {
      const item = at(i)
      if (keep ? item === selected : exact(item)) return i
    }
    return -1
  }
