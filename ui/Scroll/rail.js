import { $add, $one, $reveal, $un } from '../dom/_.js'
import Scroll, { scrollView } from './_.js'

// Leave the header outside the viewport. The template owns the active link.
export default (root, list, top = 0) => {
  const parent = list.parentNode,
    [inner, sync, drop] = Scroll(root, 'v', 'Fit'),
    view = scrollView(inner),
    refresh = () => {
      sync()
      $reveal(view, $one(list, 'A'))
    }
  $add(inner, list)
  if (top) view.scrollTop = top
  return [refresh, parent ? $un([drop], () => $add(parent, list)) : drop, view]
}
