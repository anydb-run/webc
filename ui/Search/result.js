import searchIndex from './match.js'
import { queryOf } from '../VirtualList/filter.js'
import cursorBind from '../VirtualList/cursor.js'
import Card from '../Card/_.js'
import { $add, $one, $un } from '../dom/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'

export default (root, empty, pick) => {
  let results, term
  const [inner, sync, un_scroll] = Scroll(root, 'v', 'SearchList'),
    [init, setActive, un_card] = Card(inner, pick),
    card_li = [],
    cursor = cursorBind(
      scrollView(inner),
      $one(inner, 'CardLi'),
      76,
      (from, to, at) => {
        card_li.length = to - from
        for (let i = from; i < to; ++i) card_li[i - from] = at(i)
        init(card_li, -1)
      },
      setActive,
      pick,
      true
    ),
    render = (query, item_li) => {
      const next = queryOf(query)
      if (!item_li && term === next) return
      if (item_li) results = searchIndex(item_li)
      term = next
      cursor.init(results.at, results.filter(term))
      sync()
    }

  $add(inner, empty)
  return [render, cursor.onKey, $un([un_scroll, un_card, cursor.unmount])]
}
