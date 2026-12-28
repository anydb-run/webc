import filterList, { queryOf } from '../VirtualList/filter.js'

export default (item_li) => {
  const text_li = item_li.map(([name, brief = '']) =>
    queryOf(name + ' ' + brief)
  )
  return filterList(item_li, (term) => {
    const token_li = term.split(/\s+/)
    return (_, i) => {
      for (const token of token_li)
        if (!text_li[i].includes(token)) return false
      return true
    }
  })
}
