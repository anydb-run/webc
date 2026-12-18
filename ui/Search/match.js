import filterList from '../VirtualList/filter.js'

export default (items) => {
  const text = items.map(([name, brief = '']) =>
    (name + ' ' + brief).toLowerCase()
  )
  return filterList(items, (term) => {
    const tokens = term.split(/\s+/)
    return (_, i) => {
      for (const token of tokens) if (!text[i].includes(token)) return false
      return true
    }
  })
}
