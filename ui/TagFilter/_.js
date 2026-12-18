import './_.styl'
import { $clear, $find, $get, $one, $toggle } from '../dom/_.js'
import Select from '../Select/_.js'
import { optionRead } from '../Select/option.js'

// The initial filter follows Select's fallback if a saved tag has disappeared.
export default (scope, val = '') => {
  const host = $one(scope, 'TagFilter')
  if (!host) return () => {}
  const opt_li = optionRead(host),
    apply = (tag) => {
      for (const year of $find(scope, 'TlYear')) {
        let visible = false
        for (const card of $find(year, 'TlCard')) {
          const show = !tag || $get(card, 'data-tag').split(' ').includes(tag)
          $toggle(card, 'TfOff', !show)
          if (show) visible = true
        }
        $toggle(year, 'TfOff', !visible)
      }
    }
  $clear(host)
  const { init, getVal, unmount } = Select(host, apply)
  init(opt_li, val)
  apply(getVal())
  return unmount
}
