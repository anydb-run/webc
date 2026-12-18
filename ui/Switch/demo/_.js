import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import demoBox from '../../_demo/box.js'
import Switch from '../_.js'

export default (dom) => {
  const card = demoBox(),
    status = $div('DemoMsg')
  let on_text = '',
    off_text = ''
  const syncStatus = () => $txt(status, email.checked ? on_text : off_text),
    [, email, drop_email] = Switch(card, true, syncStatus),
    [, sms, drop_sms] = Switch(card)
  $add(card, status)
  $add(dom, card)
  return $unRoot(card, [
    drop_email,
    drop_sms,
    $i18n((email_alert, sms_alert, on, off) => {
      email(email_alert)
      sms(sms_alert)
      on_text = on
      off_text = off
      syncStatus()
    })
  ])
}
