import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $span, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import O from '../_.js'

// Standalone demo for blue-ring section heading O
export default (dom) => {
  const wrap = $div('DemoCol ODemo')
  $add(dom, wrap)

  const badge = $span('Note'),
    [setTitle1, un_1] = O(wrap),
    [setTitle2, un_2] = O(wrap, '', (extra) => $add(extra, badge)),
    un_i18n = $i18n((demo, comps, items_n) => {
      setTitle1(demo)
      setTitle2(comps)
      $txt(badge, items_n(16))
    })

  return $unRoot(wrap, [un_i18n, un_1, un_2])
}
