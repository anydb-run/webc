import './_.styl'
import '../Lg/_.js'
import { $add, $div, $rm, $span, $txt, $un, $unPush } from '../dom/_.js'

const C_ROOT = 'O',
  C_TEXT = 'Text',
  C_EXTRA = 'Extra'

// Mount blue-ring section heading with optional right slot and return [setTitle, unmount]
export default (dom, title = '', rightRender) => {
  const root = $div(C_ROOT),
    text_el = $span(C_TEXT),
    setTitle = (val) => $txt(text_el, val)

  setTitle(title)
  $add(root, text_el)

  const un_li = []
  if (rightRender) {
    const extra = $div(C_EXTRA)
    $add(root, extra)
    $unPush(un_li, rightRender(extra))
  }

  $add(dom, root)

  return [setTitle, $un(un_li, () => $rm(dom, root))]
}
