import searchIndex from './match.js'
import { cycleIndex, verticalStep } from '../key/_.js'
import VirtualList from '../VirtualList/_.js'
import Card from '../Card/_.js'
import { $add, $one, $un } from '../dom/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'

// Keep the cursor, the visible list and the selected item in sync.
export default (root, empty, pick) => {
  const [inner, sync, un_scroll] = Scroll(root, 'v', 'SearchList'),
    [init, setActive, un_card] = Card(inner, pick),
    list = $one(inner, 'CardLi')
  $add(inner, empty)

  let results,
    size = 0,
    idx = 0,
    start = 0,
    term

  const cards = [],
    windowList = VirtualList(
      scrollView(inner),
      list,
      76,
      (from, to) => {
        start = from
        cards.length = to - from
        for (let i = from; i < to; ++i) cards[i - from] = results.at(i)
        init(cards, idx - start)
      },
      true
    ),
    render = (query, item_li) => {
      if (item_li) results = searchIndex(item_li)
      const next = query.trim().toLowerCase()
      if (!item_li && term === next) return
      term = next
      size = results.filter(term)
      idx = 0
      windowList.init(size)
      sync()
    },
    onKey = (e) => {
      if (!size || e.isComposing) return
      if (e.key === 'Enter') {
        e.preventDefault()
        pick(results.at(idx))
        return
      }
      const step = verticalStep(e)
      if (!step) return
      idx = cycleIndex(idx, step, size)
      windowList.reveal(idx)
      setActive(idx - start)
    }

  return [render, onKey, $un([windowList.unmount, un_scroll, un_card])]
}
