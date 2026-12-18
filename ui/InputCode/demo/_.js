import '../../_demo/_.js'
import { sendCode } from '../../_demo/request.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import InputCode from '../_.js'

export default (dom) => {
  const wrap = $div('InputStack DemoForm'),
    note = $div('DemoMsg'),
    [[target], init, drop] = InputCode(wrap, sendCode),
    off = $i18n((email, code, hint, local) => {
      init(email, code, hint)
      $txt(note, local)
    })
  target.value = 'demo@example.com'
  $add(wrap, note)
  $add(dom, wrap)
  return $unRoot(wrap, [drop, off])
}
