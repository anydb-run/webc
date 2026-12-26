import '../../_demo/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $div, $span, $txt, $unRoot } from '../../dom/_.js'
import LinkMenu from '../_.js'

const LINK_LI = [
  ['github', 'https://github.com/'],
  ['atomgit', 'https://atomgit.com/']
]

export default (dom) => {
  const row = $div('DemoRow'),
    many = $span(),
    one = $span()
  $add(row, many)
  const [init, drop] = LinkMenu(row, LINK_LI)
  $add(row, one)
  const [, direct] = LinkMenu(row, LINK_LI.slice(0, 1)),
    off = $i18n((multiple, single) => {
      $txt(many, multiple)
      $txt(one, single)
      init(multiple)
    })
  $add(dom, row)
  return $unRoot(row, [drop, direct, off])
}
