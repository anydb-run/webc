import searchIndex from './match.js'
import { queryOf } from '../VirtualList/filter.js'
import cursorBind from '../VirtualList/cursor.js'
import Card from '../Card/_.js'
import { $add, $one, $un } from '../dom/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'

export default (root, empty, pick) => {
  let results,
    term,
    count,
    first = 0
  const [inner, sync, un_scroll] = Scroll(root, 'v', 'SearchList'),
    [init, setActive, un_card] = Card(inner, pick),
    list = $one(inner, 'CardLi'),
    card_li = [],
    cursor = cursorBind(
      scrollView(inner),
      list,
      76,
      (from, to, at) => {
        // Preserve the focused result when scrolling recycles its DOM node.
        const focus = document.activeElement,
          index =
            focus?.parentNode === list
              ? first + Array.prototype.indexOf.call(list.children, focus)
              : -1
        first = from
        card_li.length = to - from
        for (let i = from; i < to; ++i) card_li[i - from] = at(i)
        init(card_li, -1)
        if (index >= 0) {
          const target = list.children[index - from] ?? $one(root, 'SearchIpt')
          if (target !== focus) target?.focus({ preventScroll: true })
        }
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
      count = results.filter(term)
      cursor.init(results.at, count, term ? 0 : null)
      sync()
    }

  $add(inner, empty)
  return [
    render,
    cursor.onKey,
    $un([un_scroll, un_card, cursor.unmount]),
    // Mount the boundary row before native Tab navigation enters the list.
    (back) => cursor.revealAt(back ? count - 1 : 0)
  ]
}
