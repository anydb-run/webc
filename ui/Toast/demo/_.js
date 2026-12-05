import './_.styl'
import { $add, $b, $div, $on, $txt } from '@webc.site/web'
import { $i18n, langSet } from '@webc.site/i18n'
import { toast, toastErr } from '../_.js'

// Standalone demo for info and error stacked toast notifications
export default (dom) => {
  const wrap = $div('ToastDemo'),
    btn_info = $b('Btn'),
    btn_err = $b('Btn ErrBtn'),
    btn_zh = $b('Btn'),
    btn_en = $b('Btn')

  $txt(btn_zh, '中文')
  $txt(btn_en, 'English')
  $add(wrap, btn_info, btn_err, btn_zh, btn_en)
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
    un_err = $on(btn_err, 'tap', () =>
      close_li.push(toastErr(txt_err, 5, dom))
    ),
    un_zh = $on(btn_zh, 'tap', () => langSet('zh')),
    un_en = $on(btn_en, 'tap', () => langSet('en'))

  return () => {
    for (let i = 0; i < close_li.length; ++i) close_li[i]()
    un_i18n()
    un_info()
    un_err()
    un_zh()
    un_en()
  }
}
