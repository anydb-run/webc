import './_.styl'
import { $add, $b, $div, $rm, $scroll, $span } from '@webc.site/web'
import { scrollBind } from '@webc.site/web/scroll.js'

const AXIS_H = 'h',
  CLS_V = 'Scroll V',
  CLS_H = 'Scroll H',
  C_VIEW = 'View',
  C_INNER = 'Inner',
  C_BAR = 'Bar',
  C_SI = 'Si'

// Mount virtual overlay scrollbar container and return [inner, unmount, sync]
export default (dom, axis = 'v', cls = '') => {
  const is_h = axis === AXIS_H,
    root = $div((is_h ? CLS_H : CLS_V) + (cls ? ' ' + cls : '')),
    view = $scroll(C_VIEW),
    inner = $div(C_INNER),
    bar = $b(C_BAR),
    si = $span(C_SI)

  $add(bar, si)
  $add(view, inner)
  $add(root, view)
  $add(dom, root)

  const [sync, un_bind] = scrollBind(root, view, inner, bar, si, is_h)
  let mounted = true

  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_bind()
    $rm(dom, root)
  }

  return [inner, unmount, sync]
}
