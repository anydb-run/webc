import './_.styl'
import '../_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'

// Standalone demo for seamless Bg fluid canvas
export default (dom) => {
  const box = $div('BgDemo Bg'),
    label_el = $div('Label')

  $add(box, label_el)
  $add(dom, box)

  return $unRoot(box, [$i18n((label) => $txt(label_el, label))])
}
