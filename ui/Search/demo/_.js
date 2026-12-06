import './_.styl'
import { $add, $div, $txt } from '@webc.site/web'
import Search from '../_.js'

const ITEM_LI = [
  ['Back', 'Circular frosted-glass back button'],
  ['Box', 'Modal popup with backdrop and Esc'],
  ['Card', 'Seamless glassmorphic card grid'],
  ['Code', 'Light code block with copy button'],
  ['Copy', 'Compact icon copy button'],
  ['H1', 'Centered metallic gradient header'],
  ['I18n', 'Language switcher button and modal'],
  ['Md', 'Safe Markdown canvas renderer'],
  ['Nav', 'Transparent sticky navbar'],
  ['O', 'Blue-ring section heading'],
  ['Pop', 'Glassmorphic floating tooltip'],
  ['Scroll', 'Virtual overlay scrollbar container'],
  ['Search', 'Command palette search modal'],
  ['Select', 'Minimal native-backed dropdown'],
  ['Tab', 'Concave seamless tab switcher'],
  ['Toast', 'Stacked lightweight toast bar']
]

// Standalone demo for Search command palette
export default (dom) => {
  const wrap = $div('SearchDemo'),
    bar = $div('Bar'),
    status = $div('Status')

  $txt(status, 'Click search icon or press / or Cmd+K')
  const un_search = Search(bar, ITEM_LI, dom, ([name]) =>
    $txt(status, 'Picked: ' + name)
  )

  $add(wrap, bar, status)
  $add(dom, wrap)

  return () => un_search()
}
