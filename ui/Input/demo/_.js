import '../../_demo/_.js'
import { $add, $div, $on, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Input, { inputValidity } from '../_.js'
import InputPassword from '../../InputPassword/_.js'

// Standalone demo showcasing empty, preset, focus-hint, compact monospace, error, and disabled Input states
export default (dom) => {
  const wrap = $div('InputStack DemoForm'),
    [, initEmail, un_email] = Input(wrap, '', 'email'),
    [, initSite, un_site] = Input(wrap, 'https://webc.site', 'url'),
    [, initPass, un_pass] = InputPassword(wrap),
    [, initEnd, un_end] = Input(
      wrap,
      'http://127.0.0.1:8088/verify',
      'url',
      'Sm Mono'
    ),
    [username, initUser, un_user] = Input(wrap, 'bad@name'),
    [in_id, initId, un_id] = Input(wrap, 'usr_9f2a4c'),
    validate = (show) =>
      inputValidity(username, username.value.includes('@') ? invalid : '', show)
  let invalid = ''
  const un_i18n = $i18n(
    (
      email,
      site,
      pass,
      pass_hint,
      endpoint,
      user,
      account_id,
      invalid_user
    ) => {
      initEmail(email)
      initSite(site)
      initPass(pass, pass_hint)
      initEnd(endpoint)
      initUser(user)
      initId(account_id)
      const show = invalid ? undefined : true
      invalid = invalid_user
      validate(show)
    }
  )

  in_id.disabled = true
  $add(dom, wrap)

  return $unRoot(wrap, [
    un_i18n,
    $on(username, 'input', () => validate(false)),
    un_email,
    un_site,
    un_pass,
    un_end,
    un_user,
    un_id
  ])
}
