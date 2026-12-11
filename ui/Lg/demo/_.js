import './_.styl'
import '../_.js'
import '../../_demo/_.js'
import { $add, $div, $rm, $span, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'

const SWATCH_LI = [
  ['--c-main', '#0071e3'],
  ['--c-ok', '#0a7c50'],
  ['--c-err', '#dc2626'],
  ['--c-ink', '#111']
]

// Standalone demo for .Lg frosted glass surface and design tokens
export default (dom) => {
  const wrap = $div('DemoCol LgDemo'),
    card = $div('Lg Panel'),
    title_el = $div('Title'),
    row = $div('Swatches')

  SWATCH_LI.forEach(([name, hex]) => {
    const chip = $div('Chip Mono'),
      dot = $span('Dot'),
      lbl = $span('Lbl')
    dot.style.background = 'var(' + name + ', ' + hex + ')'
    $txt(lbl, name)
    $add(chip, dot, lbl)
    $add(row, chip)
  })

  $add(card, title_el, row)
  $add(wrap, card)
  $add(dom, wrap)

  return $un([$i18n((title) => $txt(title_el, title))], () => $rm(dom, wrap))
}
