import './_.styl'
import { $add, $div, $span, $txt } from '@webc.site/web'
import O from '../_.js'

// Standalone demo for blue-ring section heading O
export default (dom) => {
  const wrap = $div('ODemo')
  $add(dom, wrap)
  const [, un_1] = O(wrap, 'Interactive Demo'),
    [, un_2] = O(wrap, 'Components', (extra) => {
      const badge = $span('Note')
      $txt(badge, '16 items')
      $add(extra, badge)
    })

  return () => {
    un_1()
    un_2()
  }
}
