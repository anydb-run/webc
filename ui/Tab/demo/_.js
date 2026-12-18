import './_.styl'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Tab from '../_.js'

// Standalone demo for persistent Tab switcher
export default (dom) => {
  let detail_li = []
  const wrap = $div('TabDemo'),
    note_li = [],
    renderPanel = (idx, panel) => {
      const note = $div('Note')
      note_li[idx] = note
      $txt(note, detail_li[idx])
      $add(panel, note)
    },
    [, setLabels, un_tab] = Tab(
      wrap,
      ['overview', 'api', 'i18n'].map((value, idx) => [
        value,
        '',
        renderPanel.bind(null, idx)
      ]),
      'overview',
      null,
      'webc_tab_demo',
      true
    ),
    un_i18n = $i18n((t_overview, d_overview, t_api, d_api, t_i18n, d_i18n) => {
      setLabels([t_overview, t_api, t_i18n])
      detail_li = [d_overview, d_api, d_i18n]
      note_li.forEach((el, idx) => $txt(el, detail_li[idx]))
    })

  $add(dom, wrap)
  return $unRoot(wrap, [un_i18n, un_tab])
}
