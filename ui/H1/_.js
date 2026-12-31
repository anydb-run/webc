import './_.styl'
import '../Lg/_.js'
import { $add, $div, $new, $txt, $unRoot } from '../dom/_.js'

const C_ROOT = 'H1',
  C_BRIEF = 'Brief'

export default (dom) => {
  const root = $div(C_ROOT),
    h1 = $new('h1'),
    sub = $div(C_BRIEF),
    init = (title, brief = '') => {
      $txt(h1, title)
      $txt(sub, brief)
    }

  $add(root, h1, sub)
  $add(dom, root)

  return [init, $unRoot(root)]
}
