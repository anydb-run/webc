import './_.styl'
import { $add, $attr, $div, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import TabBase from '../_.js'

export default (dom) => {
  const wrap = $div('TabBaseDemo'),
    { nav, setLabels, unmount } = TabBase(wrap, [[0], [1], [2]], 0),
    off = $i18n((period, day, week, month) => {
      $attr(nav, 'aria-label', period)
      setLabels([day, week, month])
    })
  $add(dom, wrap)
  return $unRoot(wrap, [unmount, off])
}
