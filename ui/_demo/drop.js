import './_.js'
import './drop.styl'
import { $add, $div, $txt, $unRoot } from '../dom/_.js'

export default (dom, mount, count, choice = false) => {
  const wrap = $div('DemoDrop DemoCol DemoForm'),
    msg = $div('DemoMsg')
  let current, labels
  const render = () => $txt(msg, labels[current]),
    item_li = Array.from({ length: count }, (_, idx) => {
      const pick = () => {
        current = idx
        render()
      }
      return choice ? pick : [pick, 'DemoShape' + idx]
    }),
    [init, drop] = mount(wrap, item_li)
  $add(wrap, msg)
  $add(dom, wrap)
  return [
    (title, label_li) => {
      labels = label_li
      init(title, labels)
      if (current === undefined) $txt(msg, title)
      else render()
    },
    $unRoot(wrap, [drop])
  ]
}
