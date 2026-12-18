import { $i18n } from '../../$i18n/_.js'
import { $un } from '../../dom/_.js'
import demoDrop from '../../_demo/drop.js'
import DropChoice from '../_.js'

export default (dom) => {
  const [init, drop] = demoDrop(dom, DropChoice, 3, true),
    off = $i18n((order, latest, popular, saved) =>
      init(order, [latest, popular, saved])
    )
  return $un([drop, off])
}
