import './_.styl'
import '../../Btn/_.js'
import { $add, $btn, $div, $on, $rm, $txt } from '@webc.site/web'
import Side from '../_.js'

// Demo mounting left and right slide-out drawers
export default (dom) => {
  const row = $div('SideDemo'),
    btn_l = $btn('Btn Main'),
    btn_r = $btn('Btn')

  $txt(btn_l, 'Left Side')
  $txt(btn_r, 'Right Side')
  $add(row, btn_l, btn_r)
  $add(dom, row)

  const makeContent = (title) => (body) => {
      const box = $div('SideDemoBody')
      $txt(box, title)
      $add(body, box)
    },
    side_l = Side(dom, 'left', makeContent('Left Drawer Panel')),
    side_r = Side(dom, 'right', makeContent('Right Drawer Panel')),
    un_l = $on(btn_l, 'tap', side_l.open),
    un_r = $on(btn_r, 'tap', side_r.open)

  return () => {
    un_l()
    un_r()
    side_l.unmount()
    side_r.unmount()
    $rm(dom, row)
  }
}
