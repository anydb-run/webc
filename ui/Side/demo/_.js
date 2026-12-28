import './_.styl'
import '../../Btn/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Side from '../_.js'

// Demo mounting left and right slide-out drawers
export default (dom) => {
  const row = $div('DemoRow SideDemo'),
    btn_l = $btn('Btn Main'),
    btn_r = $btn('Btn')

  $add(row, btn_l, btn_r)
  $add(dom, row)

  const box_l = $div('SideDemoBody'),
    box_r = $div('SideDemoBody'),
    side_l = Side(dom, (body) => $add(body, box_l)),
    side_r = Side(dom, (body) => $add(body, box_r), 'right')

  return $unRoot(row, [
    $i18n((left, right, left_panel, right_panel) => {
      $txt(btn_l, left)
      $txt(btn_r, right)
      $txt(box_l, left_panel)
      $txt(box_r, right_panel)
    }),
    $on(btn_l, 'tap', side_l.open),
    $on(btn_r, 'tap', side_r.open),
    side_l.unmount,
    side_r.unmount
  ])
}
