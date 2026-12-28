import { EMAIL, PHONE, SMS } from './const.js'
import TabLine from '../../TabLine/_.js'
import DropChoice from '../../DropChoice/_.js'
import { $on, $one } from '../../dom/_.js'

export default (
  bar,
  method,
  change,
  bind,
  un_li,
  [email, phone, sms],
  mobile_mode
) => {
  const mode = method === EMAIL ? EMAIL : PHONE,
    [init, , drop] = TabLine(
      bar,
      email ? [EMAIL, PHONE] : [PHONE],
      mode,
      change
    )
  bind((t) => {
    const label = phone ? t.phone_login : t.sms
    init(t.title_text, email ? [t.mail_login, label] : [label])
  })
  un_li.push(drop)
  if (!phone || !sms) return

  const row = $one(bar, 'TabLine'),
    [menu, un_menu] = DropChoice(row, [
      () => change(PHONE, false, true),
      () => change(SMS, false, true)
    ])
  bind((t) =>
    menu(t.phone_login, [t.password_login, t.sms], mobile_mode === SMS ? 1 : 0)
  )
  un_li.push(un_menu)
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
