import './_.styl'
import { $add, $div, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Timeline from '../_.js'

// Demo mounting year-grouped frosted cards with active switching
export default (dom) => {
  const wrap = $div('TimelineDemo')
  let active_href = '#release'

  const [init, , un_tl] = Timeline(wrap, (href) => {
      active_href = href
    }),
    un_i18n = $i18n((title, p1, p2, p3) => {
      init(title, [
        [
          '2026',
          [
            [p1, '12-06', '#release', active_href === '#release', '2026-12-06'],
            [p2, '12-02', '#glass', active_href === '#glass', '2026-12-02'],
            [p3, '11-25', '#arch', active_href === '#arch', '2026-11-25']
          ]
        ]
      ])
    })

  $add(dom, wrap)
  return $unRoot(wrap, [un_i18n, un_tl])
}
