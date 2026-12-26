import './_.styl'
import { $add, $div, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import H1 from '../_.js'

// Standalone demo for centered metallic gradient H1 header
export default (dom) => {
  const wrap = $div('H1Demo')
  $add(dom, wrap)
  const [init, un_h1] = H1(wrap),
    un_i18n = $i18n((brief) => init('WebC', brief))

  return $unRoot(wrap, [un_i18n, un_h1])
}
