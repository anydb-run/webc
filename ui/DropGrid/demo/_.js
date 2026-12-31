import { $i18n } from '../../$i18n/_.js'
import { $un } from '../../dom/_.js'
import demoDrop from '../../_demo/drop.js'
import DropGrid from '../_.js'

export default (dom) => {
  const [init, drop] = demoDrop(dom, DropGrid, 5),
    off = $i18n((palette, blue, red, green, purple, pink) =>
      init(palette, [blue, red, green, purple, pink])
    )
  return $un([drop, off])
}
