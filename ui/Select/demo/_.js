import './_.styl'
import '../../_demo/_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Select from '../_.js'

// Standalone demo for liquid-glass Select dropdown
export default (dom) => {
  const wrap = $div('DemoRow SelectDemo'),
    msg = $div('DemoMsg')

  let selectedText
  const renderMsg = () => {
      if (selectedText) $txt(msg, selectedText(getVal()))
    },
    { init, getVal, unmount } = Select(wrap, renderMsg)

  init(['bun', 'npx', 'deno'].map((val) => [val, val]))
  const off = $i18n((selected) => {
    selectedText = selected
    renderMsg()
  })
  $add(wrap, msg)
  $add(dom, wrap)

  return $unRoot(wrap, [off, unmount])
}
