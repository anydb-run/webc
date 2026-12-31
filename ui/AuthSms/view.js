import { $i18n } from '../$i18n/_.js'
import { inputRequired } from '../Input/_.js'
import InputPhone from '../InputPhone/_.js'

export default (phone_name, getSel, setSel, body, account, un_li) => {
  const field = InputPhone(body, account, getSel()),
    { input, init, number, unmount, setName, preference } = field
  setName(phone_name)
  inputRequired(input)
  input.name ||= 'phone'
  un_li.push(
    () => setSel(preference()),
    unmount,
    $i18n((phone) => init(phone))
  )
  return [input, number]
}
