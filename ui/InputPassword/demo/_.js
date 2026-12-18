import '../../_demo/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $attr, $div, $unRoot } from '../../dom/_.js'
import InputPassword from '../_.js'

export default (dom) => {
  const wrap = $div('InputStack DemoForm'),
    [, initCurrent, dropCurrent] = InputPassword(wrap),
    [next, initNew, dropNew] = InputPassword(wrap),
    off = $i18n((password, new_password, hint) => {
      initCurrent(password)
      initNew(new_password, hint)
    })
  $attr(next, 'autocomplete', 'new-password')
  $add(dom, wrap)
  return $unRoot(wrap, [dropCurrent, dropNew, off])
}
