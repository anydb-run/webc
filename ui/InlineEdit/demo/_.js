import demoBox from '../../_demo/box.js'
import { $add, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import { wait } from '../../_demo/request.js'
import InlineEdit from '../_.js'

export default (dom) => {
  const root = demoBox(),
    [init, , drop] = InlineEdit(
      root,
      'Mira',
      wait(() => 1)
    )
  $add(dom, root)
  return $unRoot(root, [drop, $i18n((username) => init(username))])
}
