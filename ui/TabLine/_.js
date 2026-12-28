import './_.styl'
import { $add, $attr, $div, $unRoot } from '../dom/_.js'
import TabBase from '../TabBase/_.js'

export default (dom, value_li, active_val, onChange) => {
  const root = $div('TabLine'),
    { nav, setVal, setLabels, unmount } = TabBase(
      root,
      value_li.map((value) => [value]),
      active_val,
      onChange
    ),
    init = (title, label_li) => {
      $attr(nav, 'aria-label', title)
      setLabels(label_li)
    }
  $add(dom, root)
  return [init, setVal, $unRoot(root, [unmount])]
}
