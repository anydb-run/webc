import './_.styl'
import { $add, $b, $div, $txt } from '../../dom/_.js'
import Scroll from '../_.js'

const ITEM_COUNT = 36

// Standalone demo for vertical and horizontal virtual overlay scrollbars
export default (dom) => {
  const wrap = $div('ScrollDemo'),
    v_box = $div('Wrap Vert'),
    h_box = $div('Wrap Horiz')

  $add(wrap, h_box, v_box)
  $add(dom, wrap)

  const [v_inner, syncV, un_v] = Scroll(v_box),
    [h_inner, syncH, un_h] = Scroll(h_box, { axis: 'h' }),
    v_list = $div('List'),
    h_row = $div('Row')

  for (let i = 0; i < ITEM_COUNT; ++i) {
    const v_card = $b('Item'),
      h_card = $b('Item')
    $txt(v_card, String(i + 1))
    $txt(h_card, String(i + 1))
    $add(v_list, v_card)
    $add(h_row, h_card)
  }

  $add(v_inner, v_list)
  $add(h_inner, h_row)
  syncV()
  syncH()

  return () => {
    un_v()
    un_h()
  }
}
