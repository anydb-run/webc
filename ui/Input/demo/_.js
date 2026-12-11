import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Input from '../_.js'

// Standalone demo showcasing empty, preset, focus-hint, compact monospace, error, and disabled Input states
export default (dom) => {
  const wrap = $div('DemoCol InputDemo'),
    [, setEmail, un_email] = Input(wrap, { type: 'email' }),
    [, setSite, un_site] = Input(wrap, {
      val: 'https://webc.site',
      type: 'url'
    }),
    [, setPass, un_pass] = Input(wrap, { type: 'password' }),
    [, setEnd, un_end] = Input(wrap, {
      val: 'http://127.0.0.1:8088/verify',
      type: 'url',
      cls: 'Sm Mono'
    }),
    [, setUser, un_user] = Input(wrap, { val: 'bad@name', cls: 'Err' }),
    [in_id, setId, un_id] = Input(wrap, { val: 'usr_9f2a4c' }),
    un_i18n = $i18n(
      (email, site, pass, pass_hint, endpoint, user, account_id) => {
        setEmail(email)
        setSite(site)
        setPass(pass, pass_hint)
        setEnd(endpoint)
        setUser(user)
        setId(account_id)
      }
    )

  in_id.disabled = true
  $add(dom, wrap)

  return $un(
    [un_i18n, un_email, un_site, un_pass, un_end, un_user, un_id],
    () => $rm(dom, wrap)
  )
}
