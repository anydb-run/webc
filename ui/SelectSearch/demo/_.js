import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import SelectSearch from '../_.js'

export default (dom) => {
  const wrap = $div('InputStack DemoForm'),
    picker = SelectSearch(wrap),
    note = $div('DemoMsg')
  $add(wrap, note)
  $add(dom, wrap)
  return $unRoot(wrap, [
    picker.unmount,
    $i18n((airport, pudong, haneda, changi, hint) => {
      picker.init(airport, [
        ['pudong', pudong, 'PVG'],
        ['haneda', haneda, 'HND'],
        ['changi', changi, 'SIN']
      ])
      $txt(note, hint)
    })
  ])
}
