import './_.styl'
import '../Btn/_.js'
import { $i18n } from '../$i18n/_.js'
import { $attr, $label, $on, $toggle, $un } from '../dom/_.js'
import inputAction from '../Input/action.js'

// Keep the native input mounted so toggling never discards its value or caret.
export default (dom, val = '', cls = '') => {
  const {
    input,
    init: initText,
    unmount: drop,
    row,
    button: eye
  } = inputAction(dom, 'InputPasswordEye', val, 'password', cls)
  let show, hide
  const sync = () => {
      const visible = input.type === 'text'
      $attr(eye, 'aria-pressed', String(visible))
      $label(eye, visible ? hide : show)
    },
    toggle = () => {
      input.type = input.type === 'password' ? 'text' : 'password'
      sync()
    },
    un = $un(
      [
        drop,
        $i18n((reveal, conceal) => {
          show = reveal
          hide = conceal
          sync()
        }),
        $on(eye, 'mousedown', (event) => event.preventDefault()),
        $on(eye, 'tap', toggle)
      ],
      () => {
        input.value = ''
      }
    )
  $attr(input, 'autocomplete', 'current-password')
  $toggle(row, 'InputPassword', true)
  return [input, initText, un]
}
