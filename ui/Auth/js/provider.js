import { PROVIDER } from './const.js'
import DropBar from '../../DropBar/_.js'
import { $add, $div, $txt } from '../../dom/_.js'

export const authorize = (run, login, type_id, uid, target) =>
    run(login, [type_id, uid], PROVIDER, target),
  canLogin = ([email, phone, sms], [, provider_li]) =>
    Boolean(email || phone || sms || provider_li.length)

export default (dom, [login, provider_li], run, bind, un_li) => {
  if (!provider_li.length) return
  const title = $div('AuthDivider'),
    item_li = provider_li.map(([, cls, id]) => [
      authorize.bind(null, run, login, id, 0, null),
      cls
    ])
  $add(dom, title)
  const [init, drop] = DropBar(dom, item_li, 'AuthProvider')
  bind((t) => {
    const name_li = provider_li.map(([name]) => name)
    $txt(title, t.other)
    init(
      t.more_login,
      name_li,
      name_li.map((name) => t.via(name))
    )
  })
  un_li.push(drop)
}
