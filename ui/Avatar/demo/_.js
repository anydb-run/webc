import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $unRoot } from '../../dom/_.js'
import avatar from '../../_demo/avatar.js'

export default (dom) => {
  const row = $div('DemoRow AvatarDemo')
  $add(dom, row)
  return $unRoot(row, [
    avatar(row, 'Sunset', 'Mira'),
    avatar(row, 'Summit', 'Alex'),
    avatar(row, 'Forest', '林夏')
  ])
}
