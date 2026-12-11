import { $clear, $find, $get, $has, $one, $toggle } from '../dom/_.js'
import Select from '../Select/_.js'

const C_HOST = 'TlTagSel',
  C_OPT = 'Opt',
  C_OPT_TXT = 'OptTxt',
  C_CARD = 'TlCard',
  C_YEAR = 'TlYear',
  C_ACTIVE = 'A',
  C_OFF = 'TlOff',
  // Card passes when no tag is chosen, it carries the tag, or it is the open post
  cardShow = (card_el, tag) =>
    !tag ||
    $has(card_el, C_ACTIVE) ||
    ($get(card_el, 'data-tag') || '').split(' ').includes(tag),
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

// Upgrade the SSR tag dropdown (empty data-tag means all) into a live Select that filters cards
export default (scope) => {
  const host = $one(scope, C_HOST)
  if (!host) return () => {}
  const opt_li = $find(host, C_OPT).map((el) => [
    $get(el, 'data-tag') || '',
    $one(el, C_OPT_TXT)?.textContent || ''
  ])
  $clear(host)
  return Select(host, opt_li, '', (tag) => tagApply(scope, tag)).unmount
}
