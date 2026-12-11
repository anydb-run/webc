import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $rm, $span, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import O from '../_.js'

// Standalone demo for blue-ring section heading O
export default (dom) => {
  const wrap = $div('DemoCol ODemo')
  $add(dom, wrap)

  let badge = null
  const [setTitle1, un_1] = O(wrap),
    [setTitle2, un_2] = O(wrap, {
      rightRender: (extra) => {
        badge = $span('Note')
        $add(extra, badge)
      }
    }),
    un_i18n = $i18n((demo, comps, items_n) => {
      setTitle1(demo)
      setTitle2(comps)
      if (badge) $txt(badge, items_n(16))
    })

  return $un([un_i18n, un_1, un_2], () => $rm(dom, wrap))
}
