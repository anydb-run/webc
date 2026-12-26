import '../_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $iconBtn, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'

// Standalone demo for unified Btn, Main, Err, Pill, BtnC, Sm, and BtnIco styles
export default (dom) => {
  const wrap = $div('DemoRow'),
    b_def = $btn('Btn'),
    b_main = $btn('Btn Main'),
    b_err = $btn('Btn Err'),
    b_pill = $btn('Btn Pill')

  $add(
    wrap,
    b_def,
    b_main,
    b_err,
    b_pill,
    $iconBtn('BtnC', '+'),
    $iconBtn('BtnC Sm', '−'),
    $iconBtn('BtnIco', '⋯')
  )
  $add(dom, wrap)

  return $unRoot(wrap, [
    $i18n((def, main, err, pill) => {
      $txt(b_def, def)
      $txt(b_main, main)
      $txt(b_err, err)
      $txt(b_pill, pill)
    })
  ])
}
