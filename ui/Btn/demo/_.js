import './_.styl'
import '../_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $rm, $span, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'

// Standalone demo for unified Btn, Main, Err, Pill, BtnC, Sm, and BtnIco styles
export default (dom) => {
  const wrap = $div('DemoRow BtnDemo'),
    b_def = $btn('Btn'),
    b_main = $btn('Btn Main'),
    b_err = $btn('Btn Err'),
    b_pill = $btn('Btn Pill'),
    b_cir = $btn('BtnC'),
    b_cir_ico = $span('Ico'),
    b_sm = $btn('BtnC Sm'),
    b_sm_ico = $span('Ico'),
    b_ico = $btn('BtnIco'),
    b_ico_dot = $span('Dot')

  $txt(b_cir_ico, '+')
  $txt(b_sm_ico, '+')
  $add(b_cir, b_cir_ico)
  $add(b_sm, b_sm_ico)
  $add(b_ico, b_ico_dot)
  $add(wrap, b_def, b_main, b_err, b_pill, b_cir, b_sm, b_ico)
  $add(dom, wrap)

  return $un(
    [
      $i18n((def, main, err, pill) => {
        $txt(b_def, def)
        $txt(b_main, main)
        $txt(b_err, err)
        $txt(b_pill, pill)
      })
    ],
    () => $rm(dom, wrap)
  )
}
