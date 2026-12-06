import './_.styl'
import '../_.js'
import { $add, $div, $rm, $span, $txt } from '@webc.site/web'

const SWATCH_LI = [
  ['--c-main', '#0071e3'],
  ['--c-ok', '#0a7c50'],
  ['--c-err', '#dc2626'],
  ['--c-title', '#222']
]

// Standalone demo for .Lg frosted glass surface and design tokens
export default (dom) => {
  const wrap = $div('LgDemo'),
    card = $div('Lg Panel'),
    title = $div('Title'),
    row = $div('Swatches')

  $txt(title, '.Lg Frosted Glass Surface & Tokens')
  SWATCH_LI.forEach(([name, hex]) => {
    const chip = $div('Chip'),
      dot = $span('Dot'),
      lbl = $span('Lbl')
    dot.style.background = 'var(' + name + ', ' + hex + ')'
    $txt(lbl, name)
    $add(chip, dot, lbl)
    $add(row, chip)
  })

  $add(card, title, row)
  $add(wrap, card)
  $add(dom, wrap)

  return () => $rm(dom, wrap)
}
