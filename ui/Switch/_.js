import './_.styl'
import '../Lg/_.js'
import { $add, $attr, $new, $on, $span, $txt, $unRoot } from '../dom/_.js'

// Let the checkbox own keyboard interaction, form submission and reset.
export default (dom, checked = false, onChange) => {
  const root = $new('label', 'Switch'),
    label = $span('SwitchLabel'),
    input = $new('input'),
    init = (text) => $txt(label, text)
  input.type = 'checkbox'
  input.defaultChecked = input.checked = checked
  $attr(input, 'role', 'switch')
  $add(root, label, input)
  $add(dom, root)
  return [
    input,
    init,
    $unRoot(root, [$on(input, 'change', () => onChange?.(input.checked))])
  ]
}
