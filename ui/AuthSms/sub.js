import { $i18n } from '../$i18n/_.js'
import { $on, $one } from '../dom/_.js'
import DropChoice from '../DropChoice/_.js'
import { PHONE, SMS } from '../user/_.js'

export default (bar, mode, active_mode, change, un_li) => {
  const row = $one(bar, 'TabLine'),
    [menu, un_menu] = DropChoice(row, [
      () => change(PHONE, false, true),
      () => change(SMS, false, true)
    ])
  un_li.push(
    un_menu,
    $i18n((phone_login, password_login, sms) =>
      menu(phone_login, [password_login, sms], active_mode === SMS ? 1 : 0)
    )
  )
  if (mode === PHONE) {
    const active = $one(row, 'A'),
      open = () => $one(row, 'DropTrigger').click()
    un_li.push(
      $on(active, 'tap', open),
      $on(active, 'keydown', (event) => {
        if (event.key !== 'ArrowDown') return
        event.preventDefault()
        open()
      })
    )
  }
}
