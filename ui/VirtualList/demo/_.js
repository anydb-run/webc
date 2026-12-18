import './_.styl'
import { $add, $div, $trimChildren, $txt, $un } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Scroll, { scrollView } from '../../Scroll/_.js'
import VirtualList from '../_.js'

export default (dom) => {
  let label
  const [list, sync, drop] = Scroll(dom, 'v', 'Fit VirtualListDemo'),
    { init, unmount } = VirtualList(
      scrollView(list),
      list,
      40,
      (start, end) => {
        const { children } = list
        for (let i = start; i < end; ++i) {
          const el = children[i - start] ?? $div()
          $txt(el, label + ' ' + (i + 1))
          if (!el.parentNode) $add(list, el)
        }
        $trimChildren(list, end - start)
      }
    )
  return $un([
    $i18n((item) => {
      label = item
      init(10000)
      sync()
    }),
    unmount,
    drop
  ])
}
