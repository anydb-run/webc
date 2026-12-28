import '../../_demo/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import DropMenu from '../_.js'

export default (dom) => {
  const row = $div('DemoRow'),
    msg = $div('DemoMsg')
  let current = 0,
    texts
  const select = (idx) => {
      current = idx
      $txt(msg, texts[idx])
    },
    [labels, drop] = DropMenu(
      row,
      [[() => select(1)], [() => select(2)]],
      'BtnC'
    ),
    un_text = $i18n((actions, rename, duplicate) => {
      texts = [actions, rename, duplicate]
      labels(actions, [rename, duplicate])
      select(current)
    })
  $add(row, msg)
  $add(dom, row)
  return $unRoot(row, [drop, un_text])
}
