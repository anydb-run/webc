import './_.styl'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Timeline from '../_.js'

// Demo mounting year-grouped frosted cards with active switching and mobile Side drawer
export default (dom) => {
  const wrap = $div('TimelineDemo')
  let active_href = '#release'

  const {
      setGroups,
      setActive,
      setTitle,
      unmount: un_tl
    } = Timeline(wrap, '', [], dom, (href) => {
      active_href = href
      setActive(href)
    }),
    un_i18n = $i18n((title, p1, p2, p3) => {
      setTitle(title)
      setGroups([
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
  return $un([un_i18n, un_tl], () => $rm(dom, wrap))
}
