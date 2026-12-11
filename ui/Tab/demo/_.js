import './_.styl'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Tab from '../_.js'

// Standalone demo for persistent Tab switcher
export default (dom) => {
  const wrap = $div('TabDemo'),
    note_map = new Map()
  $add(dom, wrap)

  let copy_map = {}

  const renderPanel = (key) => (panel) => {
      const p = $div('Note')
      note_map.set(key, p)
      if (copy_map[key] !== undefined) $txt(p, copy_map[key])
      $add(panel, p)
    },
    [, setLabels, un_tab] = Tab(
      wrap,
      [
        ['overview', '', renderPanel('overview')],
        ['api', '', renderPanel('api')],
        ['i18n', '', renderPanel('i18n')]
      ],
      {
        active_val: 'overview',
        store_key: 'webc_tab_demo'
      }
    ),
    un_i18n = $i18n((t_overview, d_overview, t_api, d_api, t_i18n, d_i18n) => {
      copy_map = {
        overview: d_overview,
        api: d_api,
        i18n: d_i18n
      }
      setLabels([t_overview, t_api, t_i18n])
      for (const [k, el] of note_map) $txt(el, copy_map[k] ?? '')
    })

  return $un([un_i18n, un_tab], () => $rm(dom, wrap))
}
