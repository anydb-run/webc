import demoBox from '../../_demo/box.js'
import { $add, $span, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import ManageList from '../_.js'

export default (dom) => {
  const wrap = demoBox(),
    item_li = ['Atlas', 'Cedar', 'Delta'],
    render = (active) => {
      drop?.()
      drop = ManageList(
        wrap,
        item_li,
        (item) => Number(item === active),
        (item, { row, menu, un_li }) => {
          const label = $span()
          $txt(label, item)
          $add(row, label)
          if (item === active) {
            const status = $span('DemoMsg')
            $add(row, status)
            un_li.push($i18n((current) => $txt(status, current)))
          } else {
            const init = menu([[render.bind(null, item)]])
            un_li.push($i18n((make_default) => init(item, [make_default])))
          }
        }
      )
    }
  let drop
  $add(dom, wrap)
  render(item_li[1])
  return $unRoot(wrap, [() => drop()])
}
