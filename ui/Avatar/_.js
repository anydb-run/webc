import './_.styl'
import '../Lg/_.js'
import { $add, $attr, $img, $join, $on, $rm, $span, $unRoot } from '../dom/_.js'

export const avatarClass = (dom, cls, alt) => {
  const root = $span($join('Avatar', cls))
  if (alt) {
    $attr(root, 'role', 'img')
    $attr(root, 'aria-label', alt)
  }
  $add(dom, root)
  return () => $rm(root)
}

export default (dom, url, alt = '') => {
  const root = $span('Avatar'),
    img = $img(),
    drop = $unRoot(root, [$on(img, 'error', () => drop())])
  img.alt = alt
  img.referrerPolicy = 'no-referrer'
  img.src = url
  $add(root, img)
  $add(dom, root)
  return drop
}
