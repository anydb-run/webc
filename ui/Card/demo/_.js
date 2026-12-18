import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Card from '../_.js'

// Standalone demo for seamless glassmorphic Card grid
export default (dom) => {
  const wrap = $div('DemoCol CardDemo'),
    status = $div('DemoMsg')

  let picked_name = '',
    txt_pick = '',
    selectedFn = null

  const renderStatus = () =>
      $txt(
        status,
        picked_name && selectedFn ? selectedFn(picked_name) : txt_pick
      ),
    [init, , un_card] = Card(wrap, ([name]) => {
      picked_name = name
      renderStatus()
    }),
    un_i18n = $i18n((pick, selected, d_box, d_copy, d_tab, d_search) => {
      txt_pick = pick
      selectedFn = selected
      init([
        ['Box', d_box],
        ['Copy', d_copy],
        ['Tab', d_tab],
        ['Search', d_search]
      ])
      renderStatus()
    })

  $add(wrap, status)
  $add(dom, wrap)

  return $unRoot(wrap, [un_i18n, un_card])
}
