import { $add, $attr, $btn, $span, $toggle, $txt } from '../dom/_.js'
import excerpt from './excerpt.js'
import { TITLE, LINE, MORE, PREVIEW } from './row.js'

const label = (btn, cls, text) => {
    const el = $span(cls)
    $txt(el, text)
    $add(btn, el)
    return el
  },
  titleRender = (btn, group, badge) => {
    const { title, out, hit_li, title_hit, path_hit } = group
    $toggle(btn, 'HitTop', true)
    if (badge) $attr(label(btn, 'HitTag', badge), 'title', badge)
    label(btn, 'HitTitle', title)
    if (hit_li.length) label(btn, 'HitCount', hit_li.length)
    if (path_hit && !title_hit) label(btn, 'HitPath', out)
  }

export default ({ kind, group, hit, section, size }, badgeOf, actionLabel) => {
  const btn = $btn('FullSearchHit')
  if (kind === TITLE) titleRender(btn, group, badgeOf?.(group.out, group.path))
  else if (kind === LINE) {
    $toggle(btn, 'HitLine', true)
    $toggle(btn, 'Heading', hit.line.is_heading)
    if (section) label(btn, 'HitSection', section)
    label(btn, 'HitSnippet', excerpt(hit))
  } else {
    const more = kind === MORE
    $toggle(btn, 'HitAction', true)
    $toggle(btn, 'Fold', !more)
    $attr(btn, 'aria-expanded', String(!more || size > PREVIEW))
    $txt(btn, actionLabel(more ? group.hit_li.length - size : 0))
  }
  return btn
}
