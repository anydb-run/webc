import '../../_demo/_.js'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import toast from '../../Toast/_.js'
import Http404 from '../_.js'

// Standalone demo for interactive liquid-glass 404 ghost component
export default (dom) => {
  const stage = $div('DemoCol'),
    [setHref, un_404] = Http404(stage, {
      home_href: '/zh/',
      onHome: (href) => toast(tip_fn(href), { timeout_s: 2, dom })
    })
  let tip_fn = (href) => href

  $add(dom, stage)

  const un_i18n = $i18n((back_tip) => {
    tip_fn = back_tip
    setHref('/')
  })

  return $un([un_i18n, un_404], () => $rm(dom, stage))
}
