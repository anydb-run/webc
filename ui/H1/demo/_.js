import './_.styl'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import H1 from '../_.js'

// Standalone demo for centered metallic gradient H1 header
export default (dom) => {
  const wrap = $div('H1Demo')
  $add(dom, wrap)
  const [, setBrief, un_h1] = H1(wrap, { title: 'WebC' }),
    un_i18n = $i18n((brief) => setBrief(brief))

  return $un([un_i18n, un_h1], () => $rm(dom, wrap))
}
