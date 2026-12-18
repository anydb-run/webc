import './_.styl'
import '../../_demo/_.js'
import { $add, $attr, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import TabLine from '../_.js'

export default (dom) => {
  const wrap = $div('DemoCol DemoForm'),
    note = $div('TabLineNote')
  let selected = 0,
    text_li
  const select = (idx) => {
      selected = idx
      $txt(note, text_li[idx])
    },
    [init, , drop] = TabLine(wrap, [0, 1], selected, select),
    off = $i18n((category, recent, saved, recent_hint, saved_hint) => {
      text_li = [recent_hint, saved_hint]
      init(category, [recent, saved])
      select(selected)
    })
  $attr(note, 'role', 'status')
  $add(wrap, note)
  $add(dom, wrap)
  return $unRoot(wrap, [drop, off])
}
