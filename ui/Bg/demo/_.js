import './_.styl'
import '../_.js'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'

// Standalone demo for seamless Bg fluid canvas
export default (dom) => {
  const box = $div('BgDemo Bg'),
    label_el = $div('Label')

  $add(box, label_el)
  $add(dom, box)

  return $un([$i18n((label) => $txt(label_el, label))], () => $rm(dom, box))
}
