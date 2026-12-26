import './_.styl'
import { $add, $b, $join, $div, $scroll, $span, $unRoot } from '../dom/_.js'
import { scrollBind } from './scroll.js'

export const scrollView = (inner) => inner.parentNode

// Mount virtual overlay scrollbar container and return [inner, sync, unmount]
export default (dom, axis = 'v', cls = '') => {
  const is_h = axis === 'h',
    root = $div($join(is_h ? 'Scroll H' : 'Scroll V', cls)),
    view = $scroll('View'),
    inner = $div('Inner'),
    bar = $b('ScrollBar'),
    si = $span('Si')

  $add(bar, si)
  $add(view, inner)
  $add(root, view)
  $add(dom, root)

  const [sync, un_bind] = scrollBind(root, view, inner, bar, si, is_h)
  return [inner, sync, $unRoot(root, [un_bind])]
}
