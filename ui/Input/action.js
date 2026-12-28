import { $add, $div, $iconBtn, $join, $unRoot } from '../dom/_.js'
import Input from './_.js'

// Keep the action outside the label so it has its own focus and accessible name.
export default (dom, icon, value, type, cls) => {
  const row = $div('InputAction InputGroup'),
    [input, init, drop] = Input(row, value, type, cls),
    button = $iconBtn($join('BtnIco', icon))
  $add(row, button)
  $add(dom, row)
  return { input, init, row, button, unmount: $unRoot(row, [drop]) }
}
