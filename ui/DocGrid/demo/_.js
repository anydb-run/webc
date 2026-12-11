import './_.styl'
import '../_.js'
import '../../Lg/_.js'
import '../../_demo/_.js'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'

// Standalone demo visualizing .DocGrid 3-column and .Col2 2-column layouts
export default (dom) => {
  const wrap = $div('DemoCol DocGridDemo'),
    grid3 = $div('DocGrid'),
    grid2 = $div('Col2'),
    box_side = $div('Lg BoxSlot'),
    box_article = $div('Lg BoxSlot'),
    box_toc = $div('Lg BoxSlot Toc'),
    col_l = $div('Col'),
    card_l = $div('Lg BoxSlot'),
    col_r = $div('Col'),
    card_r = $div('Lg BoxSlot')

  $add(grid3, box_side, box_article, box_toc)
  $add(col_l, card_l)
  $add(col_r, card_r)
  $add(grid2, col_l, col_r)
  $add(wrap, grid3, grid2)
  $add(dom, wrap)

  return $un(
    [
      $i18n((side, article, toc, col_l, col_r) => {
        $txt(box_side, side)
        $txt(box_article, article)
        $txt(box_toc, toc)
        $txt(card_l, col_l)
        $txt(card_r, col_r)
      })
    ],
    () => $rm(dom, wrap)
  )
}
