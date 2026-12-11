import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Search from '../_.js'

// Standalone demo for Search command palette with live i18n data loader
export default (dom) => {
  const wrap = $div('DemoRow SearchDemo'),
    bar = $div('Bar'),
    status = $div('DemoMsg')

  let picked_name = '',
    txt_hint = '',
    pickedFn = null

  const renderStatus = () =>
      $txt(status, picked_name && pickedFn ? pickedFn(picked_name) : txt_hint),
    [setList, un_search] = Search(
      bar,
      () => [],
      dom,
      ([name]) => {
        picked_name = name
        renderStatus()
      }
    ),
    un_i18n = $i18n(
      (
        hint,
        picked,
        d_back,
        d_bg,
        d_box,
        d_btn,
        d_card,
        d_code,
        d_copy,
        d_lg,
        d_search,
        d_select,
        d_tab
      ) => {
        txt_hint = hint
        pickedFn = picked
        setList(() => [
          ['Back', d_back],
          ['Bg', d_bg],
          ['Box', d_box],
          ['Btn', d_btn],
          ['Card', d_card],
          ['Code', d_code],
          ['Copy', d_copy],
          ['Lg', d_lg],
          ['Search', d_search],
          ['Select', d_select],
          ['Tab', d_tab]
        ])
        renderStatus()
      }
    )

  $add(wrap, bar, status)
  $add(dom, wrap)

  return $un([un_i18n, un_search], () => $rm(dom, wrap))
}
