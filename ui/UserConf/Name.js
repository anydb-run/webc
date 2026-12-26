import { $i18n } from '../$i18n/_.js'
import { $un } from '../dom/_.js'
import InlineEdit from '../InlineEdit/_.js'

export default (save, dom, value, uid, changed) => {
  const [init, , drop] = InlineEdit(
    dom,
    value,
    save.bind(null, uid),
    changed,
    'nickname'
  )
  return $un([
    drop,
    $i18n((username, invalid_name) => init(username, invalid_name))
  ])
}
