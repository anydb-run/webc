import './_.styl'
import '../_.js'
import '../../Lg/_.js'
import { $add, $div, $rm, $txt } from '@webc.site/web'

// Standalone demo visualizing .DocGrid 3-column and .Col2 2-column layouts
export default (dom) => {
  const wrap = $div('DocGridDemo'),
    grid3 = $div('DocGrid'),
    grid2 = $div('Col2')

  ;['Side', 'Article', 'Toc'].forEach((label) => {
    const box = $div('Lg BoxSlot' + (label === 'Toc' ? ' Toc' : ''))
    $txt(box, label)
    $add(grid3, box)
  })

  ;['Col L', 'Col R'].forEach((label) => {
    const col = $div('Col'),
      card = $div('Lg BoxSlot')
    $txt(card, label)
    $add(col, card)
    $add(grid2, col)
  })

  $add(wrap, grid3, grid2)
  $add(dom, wrap)
  return () => $rm(dom, wrap)
}
