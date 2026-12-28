import '../../_demo/_.js'
import { $add, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import InputPhone from '../_.js'

export default (dom) => {
  const wrap = $div('InputStack DemoForm'),
    field = InputPhone(wrap),
    note = $div('DemoMsg'),
    result = $div('Mono'),
    update = () => $txt(result, field.number())
  $add(wrap, note, result)
  $add(dom, wrap)
  return $unRoot(wrap, [
    field.unmount,
    $on(field.input, 'input', update),
    $i18n((phone, hint) => {
      field.init(phone)
      $txt(note, hint)
    })
  ])
}
