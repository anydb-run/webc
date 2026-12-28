import { $i18n } from '../$i18n/_.js'
import { $on, $un } from '../dom/_.js'

// Browser constraints remain authoritative, including rules supplied by callers.
const messageOf = (
  { validity, value, type, validationMessage },
  [required, file, email, url]
) => {
  if (validity.customError || !required) return validationMessage
  if (validity.valueMissing || (validity.patternMismatch && !value.trim()))
    return type === 'file' ? file : required
  if (validity.typeMismatch) {
    if (type === 'email') return email
    if (type === 'url') return url
  }
  return validationMessage
}

export default (input, render) => {
  let labels = [],
    visible = false
  const sync = (show = visible) => {
      const message = show ? messageOf(input, labels) : ''
      visible = Boolean(message)
      render(message)
      return message
    },
    invalid = (event) => {
      if (!sync(true)) return
      event.preventDefault()
      const { form } = input
      if (!form || form.querySelector(':invalid') === input) input.focus()
    },
    unmount = $un([
      $on(input, 'input', () => {
        if (visible) sync(false)
      }),
      $on(input, 'blur', () => {
        if (input.value) sync(true)
      }),
      $on(input, 'invalid', invalid),
      $i18n((required_field, required_file, invalid_email, invalid_url) => {
        labels = [required_field, required_file, invalid_email, invalid_url]
        if (visible) sync()
      })
    ])
  return [sync, unmount]
}
