import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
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
    un_back = Back(wrap, '', () => {
      ++count
      renderMsg()
    }),
    un_i18n = $i18n((tap, tapped) => {
      tap_str = tap
      tappedFn = tapped
      renderMsg()
    })

  $add(wrap, msg)
  $add(dom, wrap)

  return $unRoot(wrap, [un_back, un_i18n])
}
