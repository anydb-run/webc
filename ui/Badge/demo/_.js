import './_.styl'
import '../_.js'
import { $add, $div, $span, $txt, $unRoot } from '../../dom/_.js'

// Standalone demo displaying neutral, Main, Ok, and Err Badge variants
export default (dom) => {
  const wrap = $div('BadgeDemo'),
    row_li = [
      ['Badge', '12'],
      ['Badge Main', 'v2.0'],
      ['Badge Ok', '99+'],
      ['Badge Warn', 'Beta'],
      ['Badge Err', '3']
    ]

  row_li.forEach(([cls, text]) => {
    const el = $span(cls)
    $txt(el, text)
    $add(wrap, el)
  })

  $add(dom, wrap)
  return $unRoot(wrap)
}
