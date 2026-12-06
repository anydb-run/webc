import './_.styl'
import { $add, $b, $div, $on, $txt } from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'
import { toast, toastErr } from '../_.js'

// Standalone demo for info and error stacked toast notifications
export default (dom) => {
  const wrap = $div('ToastDemo'),
    btn_info = $b('Btn'),
    btn_err = $b('Btn ErrBtn')

  $add(wrap, btn_info, btn_err)
  $add(dom, wrap)

  let txt_info = '',
    txt_err = ''
  const close_li = [],
    un_i18n = $i18n((info, err) => {
      txt_info = info
      txt_err = err
      $txt(btn_info, info)
      $txt(btn_err, err)
    }),
    un_info = $on(btn_info, 'tap', () =>
      close_li.push(toast(txt_info, 5, dom))
    ),
    un_err = $on(btn_err, 'tap', () => close_li.push(toastErr(txt_err, 5, dom)))

  return () => {
    close_li.forEach((close) => close())
    un_i18n()
    un_info()
    un_err()
  }
}
