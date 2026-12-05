import './_.styl'
import { $add, $div, $txt } from '@webc.site/web'
import Tab from '../_.js'

const ITEM_LI = [
  [
    'overview',
    'Overview',
    'Zero-class functional tab component for Web and Lynx.'
  ],
  [
    'api',
    'API',
    'Tab(dom, item_li, active_val, onChange, store_key) -> [setVal, unmount]'
  ],
  ['lynx', 'Lynx', 'Same source compiles to Web DOM and Lynx Element PAPI.']
]

// Standalone demo for persistent cross-platform Tab switcher
export default (dom) => {
  const wrap = $div('TabDemo')
  $add(dom, wrap)

  const [, unmount] = Tab(
    wrap,
    ITEM_LI.map(([val, label, copy]) => [
      val,
      label,
      (panel) => {
        const p = $div('Note')
        $txt(p, copy)
        $add(panel, p)
      }
    ]),
    'overview',
    null,
    'webc_tab_demo'
  )

  return unmount
}
