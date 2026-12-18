import './_.styl'
import { $i18n, LANG } from '../$i18n/_.js'
import { $toggle, $un } from '../dom/_.js'
import { countryOptions, likelyRegion } from '../country/_.js'
import SelectSearch from '../SelectSearch/_.js'

export default (dom, onChange, value = '') => {
  const { input, init, getVal, isEditing, setVal, unmount } = SelectSearch(
      dom,
      onChange
    ),
    drop = $un([
      unmount,
      $i18n((country) => {
        init(
          country,
          countryOptions(LANG),
          getVal() || value || likelyRegion(LANG)
        )
      })
    ])
  $toggle(input.parentNode, 'SelectCountry', true)
  return { input, getVal, isEditing, setVal, unmount: drop }
}
