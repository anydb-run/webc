import { $i18n } from '../$i18n/_.js'
import { $attr } from '../dom/_.js'
import Input, { inputRequired } from '../Input/_.js'

export default (body, account, un_li) => {
  const [input, init, drop] = Input(body, account, 'email')
  inputRequired(input)
  input.name ||= 'email'
  $attr(input, 'autocomplete', 'username')
  un_li.push(
    drop,
    $i18n((email) => init(email))
  )
  return [input, () => input.value.trim()]
}
