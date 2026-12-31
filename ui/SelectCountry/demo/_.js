import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import SelectCountry from '../_.js'

export default (dom) => {
  const wrap = $div('DemoCol DemoForm'),
    note = $div('DemoMsg'),
    result = $div('Mono'),
    picker = SelectCountry(wrap, (iso) => $txt(result, iso))
  $add(wrap, note, result)
  $add(dom, wrap)
  return $unRoot(wrap, [picker.unmount, $i18n((hint) => $txt(note, hint))])
}
