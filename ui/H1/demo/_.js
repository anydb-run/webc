import './_.styl'
import { $add, $div } from '@webc.site/web'
import H1 from '../_.js'

// Standalone demo for centered metallic gradient H1 header
export default (dom) => {
  const wrap = $div('H1Demo')
  $add(dom, wrap)
  const [, , unmount] = H1(
    wrap,
    'WebC',
    'Functional cross-platform components for Web and Lynx'
  )
  return unmount
}
