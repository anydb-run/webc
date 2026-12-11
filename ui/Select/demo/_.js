import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Select from '../_.js'

// Standalone demo for liquid-glass Select dropdown
export default (dom) => {
  const wrap = $div('DemoRow SelectDemo'),
    msg = $div('DemoMsg')

  let cur_val = 'bun',
    selectedFn = null

  const renderMsg = () => {
      if (selectedFn) $txt(msg, selectedFn(cur_val))
    },
    { unmount: un_sel } = Select(
      wrap,
      [
        ['bun', 'bun'],
        ['npx', 'npx'],
        ['deno', 'deno']
      ],
      cur_val,
      (val) => {
        cur_val = val
        renderMsg()
      }
    ),
    un_i18n = $i18n((selected) => {
      selectedFn = selected
      renderMsg()
    })

  $add(wrap, msg)
  $add(dom, wrap)

  return $un([un_i18n, un_sel], () => $rm(dom, wrap))
}
