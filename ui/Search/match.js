import filterList, { queryOf } from '../VirtualList/filter.js'

export default (item_li) => {
  const text_li = item_li.map(([name, brief = '']) =>
    queryOf(name + ' ' + brief)
  )
  return filterList(item_li, (term) => {
    const token_li = []
    let start = 0
    for (let i = 0; i <= term.length; ++i) {
      if (i < term.length && term[i].trim()) continue
      if (start < i) token_li.push(term.slice(start, i))
      start = i + 1
    }
    return (_, i) => {
      for (const token of token_li)
        if (!text_li[i].includes(token)) return false
      return true
    }
  })
}
