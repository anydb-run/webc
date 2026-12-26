import { $i18n } from '../../$i18n/_.js'
import { $un } from '../../dom/_.js'
import demoDrop from '../../_demo/drop.js'
import DropBar from '../_.js'

export default (dom) => {
  const [init, drop] = demoDrop(dom, DropBar, 8),
    off = $i18n((more, blue, red, green, purple, pink, orange, cyan, indigo) =>
      init(more, [blue, red, green, purple, pink, orange, cyan, indigo])
    )
  return $un([drop, off])
}
