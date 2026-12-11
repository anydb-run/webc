import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Back from '../_.js'

// Standalone demo for circular frosted-glass Back button
export default (dom) => {
  const wrap = $div('DemoRow BackDemo'),
    msg = $div('DemoMsg')

  let count = 0,
    tap_str = '',
    tappedFn = null

  const renderMsg = () =>
      $txt(msg, count > 0 && tappedFn ? tappedFn(count) : tap_str),
    un_back = Back(wrap, {
      href: '',
      onTap: () => {
        ++count
        renderMsg()
      }
    }),
    un_i18n = $i18n((tap, tapped) => {
      tap_str = tap
      tappedFn = tapped
      renderMsg()
    })

  $add(wrap, msg)
  $add(dom, wrap)

  return $un([un_back, un_i18n], () => $rm(dom, wrap))
}
