import '../../Btn/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import { toast, toastErr } from '../_.js'

// Standalone demo for info and error stacked toast notifications
export default (dom) => {
  const wrap = $div('DemoRow ToastDemo'),
    btn_info = $btn('Btn'),
    btn_err = $btn('Btn Err')

  $add(wrap, btn_info, btn_err)
  $add(dom, wrap)

  let txt_info = '',
    txt_err = ''
  const close_set = new Set(),
    spawn = (text, err = false) => {
      let close = null
      close = (err ? toastErr : toast)(
        (body) => {
          $txt(body, text)
          return () => close_set.delete(close)
        },
        5,
        dom
      )
      close_set.add(close)
    }

  return $un(
    [
      $i18n((info, err) => {
        txt_info = info
        txt_err = err
        $txt(btn_info, info)
        $txt(btn_err, err)
      }),
      $on(btn_info, 'tap', () => spawn(txt_info)),
      $on(btn_err, 'tap', () => spawn(txt_err, true))
    ],
    () => {
      close_set.forEach((close) => close(true))
      $rm(dom, wrap)
    }
  )
}
