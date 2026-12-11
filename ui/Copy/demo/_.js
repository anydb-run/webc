import './_.styl'
import { $add, $div, $span, $txt } from '../../dom/_.js'
import Copy from '../_.js'

// Standalone demo for compact icon Copy button
export default (dom) => {
  const wrap = $div('CopyDemo'),
    sample = $span('Sample Mono'),
    slot = $div('CopySlot'),
    text = 'bun i -g @webc.site/cli'

  $txt(sample, text)
  $add(wrap, sample, slot)
  $add(dom, wrap)

  return Copy(slot, () => text)
}
