import './_.styl'
import '../../Btn/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Side from '../_.js'

// Demo mounting left and right slide-out drawers
export default (dom) => {
  const row = $div('DemoRow SideDemo'),
    btn_l = $btn('Btn Main'),
    btn_r = $btn('Btn')

  $add(row, btn_l, btn_r)
  $add(dom, row)

  let txt_l = '',
    txt_r = '',
    box_l = null,
    box_r = null

  const syncPanels = () => {
      if (box_l) $txt(box_l, txt_l)
      if (box_r) $txt(box_r, txt_r)
    },
    makeContent = (is_right) => (body) => {
      const box = $div('SideDemoBody')
      if (is_right) box_r = box
      else box_l = box
      syncPanels()
      $add(body, box)
      return () => {
        if (is_right) box_r = null
        else box_l = null
      }
    },
    side_l = Side(dom, makeContent(false), { side: 'left' }),
    side_r = Side(dom, makeContent(true), { side: 'right' })

  return $un(
    [
      $i18n((left, right, left_panel, right_panel) => {
        $txt(btn_l, left)
        $txt(btn_r, right)
        txt_l = left_panel
        txt_r = right_panel
        syncPanels()
      }),
      $on(btn_l, 'tap', side_l.open),
      $on(btn_r, 'tap', side_r.open),
      side_l.unmount,
      side_r.unmount
    ],
    () => $rm(dom, row)
  )
}
