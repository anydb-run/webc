import './_.styl'
import { $add, $div, $rm, $span, $txt } from '@webc.site/web'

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

  let un_right = null
  if (typeof rightRender === 'function') {
    const extra = $div(C_EXTRA)
    $add(root, extra)
    const res = rightRender(extra)
    if (typeof res === 'function') un_right = res
  }

  $add(dom, root)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_right?.()
    $rm(dom, root)
  }

  return [setTitle, unmount]
}
