import demoBox from '../../_demo/box.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $un, $unRoot } from '../../dom/_.js'
import Input, { inputRequired } from '../../Input/_.js'
import EditRow from '../_.js'

export default (dom) => {
  const wrap = demoBox(),
    editor = (form, value) => {
      const [input, init, drop] = Input(form, value)
      inputRequired(input)
      return [
        input,
        () => input.value.trim() || null,
        $un([drop, $i18n((city) => init(city))])
      ]
    },
    [init, , drop] = EditRow(wrap, 'Lisbon', editor)
  $add(dom, wrap)
  return $unRoot(wrap, [drop, $i18n((city) => init(city))])
}
