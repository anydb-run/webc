import '../../_demo/_.js'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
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
    [setList, , un_card] = Card(wrap, [], {
      onPick: ([name]) => {
        picked_name = name
        renderStatus()
      }
    }),
    un_i18n = $i18n((pick, selected, d_box, d_copy, d_tab, d_search) => {
      txt_pick = pick
      selectedFn = selected
      setList([
        ['Box', d_box],
        ['Copy', d_copy],
        ['Tab', d_tab],
        ['Search', d_search]
      ])
      renderStatus()
    })

  $add(wrap, status)
  $add(dom, wrap)

  return $un([un_i18n, un_card], () => $rm(dom, wrap))
}
