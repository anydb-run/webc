import './_.styl'
import '../_.js'
import { $add, $div, $rm, $txt } from '@webc.site/web'

// Standalone demo for seamless Bg fluid canvas
export default (dom) => {
  const box = $div('BgDemo Bg'),
    label = $div('Label')

  $txt(label, 'Seamless Fluid Silk Canvas')
  $add(box, label)
  $add(dom, box)

  return () => $rm(dom, box)
}
