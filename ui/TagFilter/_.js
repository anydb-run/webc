import './_.styl'
import { $clear, $find, $get, $one, $toggle } from '../dom/_.js'
import Select from '../Select/_.js'

const C_HOST = 'TagFilter',
  C_OPT = 'Opt',
  C_OPT_TXT = 'OptTxt',
  C_OPT_META = 'OptMeta',
  C_CARD = 'TlCard',
  C_YEAR = 'TlYear',
  C_OFF = 'TfOff',
  // Card passes when no tag is chosen or it carries the tag
  cardShow = (card_el, tag) =>
    !tag || ($get(card_el, 'data-tag') || '').split(' ').includes(tag),
  // Hide non-matching cards and any year section left without visible cards
  tagApply = (scope, tag) =>
    $find(scope, C_YEAR).forEach((year_el) => {
      const show_li = $find(year_el, C_CARD).map((card_el) => {
        const show = cardShow(card_el, tag)
        $toggle(card_el, C_OFF, !show)
        return show
      })
      $toggle(year_el, C_OFF, !show_li.includes(true))
    })

// Upgrade a .TagFilter host (SSR or cloned Select markup, empty data-val means all) into a live
// Select that filters every .TlCard / .TlYear inside scope; returns unmount
export default (scope) => {
  const host = $one(scope, C_HOST)
  if (!host) return () => {}
  const opt_li = $find(host, C_OPT).map((el) => [
    $get(el, 'data-val') || '',
    $one(el, C_OPT_TXT)?.textContent || '',
    $one(el, C_OPT_META)?.textContent || ''
  ])
  $clear(host)
  return Select(host, opt_li, {
    onChange: (tag) => tagApply(scope, tag)
  }).unmount
}
