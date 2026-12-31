import './_.styl'
import { $find, $get, $one } from '../dom/_.js'
import { selectHydrate } from '../Select/_.js'

export const tagApply = (scope, tag) => {
    for (const year of $find(scope, 'TlYear')) {
      let visible = false
      for (const card of $find(year, 'TlCard')) {
        card.hidden = !!tag && !$get(card, 'data-tag').split(' ').includes(tag)
        if (!card.hidden) visible = true
      }
      year.hidden = !visible
    }
  },
  tagBind = (scope, host) => {
    const apply = tagApply.bind(null, scope),
      [refresh, value, unmount] = selectHydrate(host, apply),
      sync = (tag) => {
        refresh(tag)
        apply(value())
      }
    return [sync, unmount]
  }

export default (scope, val = '') => {
  const host = $one(scope, 'TagFilter')
  if (!host) return () => {}
  const [sync, unmount] = tagBind(scope, host)
  sync(val)
  return unmount
}
