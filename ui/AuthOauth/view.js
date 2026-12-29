import { $i18n } from '../$i18n/_.js'
import { $add, $div, $txt } from '../dom/_.js'
import DropBar from '../DropBar/_.js'
import { PROVIDER } from '../user/_.js'

export default (dom, authorize, provider_li, run, un_li) => {
  const title = $div('AuthDivider'),
    item_li = provider_li.map(([, cls, id]) => [
      () => run(authorize, [id, 0], PROVIDER, null),
      cls
    ])
  $add(dom, title)
  const [init, drop] = DropBar(dom, item_li, 'AuthProvider')
  un_li.push(
    drop,
    $i18n((other, more_login, via) => {
      const name_li = provider_li.map(([name]) => name)
      $txt(title, other)
      init(
        more_login,
        name_li,
        name_li.map((name) => via(name))
      )
    })
  )
}
