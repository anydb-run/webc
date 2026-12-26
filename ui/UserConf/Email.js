import { $i18n } from '../$i18n/_.js'
import { $attr, $un } from '../dom/_.js'
import Input from '../Input/_.js'
import ContactList from './ContactList.js'

const target = (form) => {
  const [input, init, drop] = Input(form, '', 'email')
  $attr(input, 'autocomplete', 'email')
  return [
    input,
    () => input.value.trim(),
    $un([drop, $i18n((new_email) => init(new_email))])
  ]
}

const labels = (init) =>
  $i18n(
    (
      email,
      primary_email,
      promote_email,
      add_email,
      invalid_contact,
      edit_contact
    ) =>
      init(
        email,
        primary_email,
        promote_email,
        add_email,
        invalid_contact,
        edit_contact
      )
  )

export default /*#__PURE__*/ ContactList.bind(null, () => target, labels)
