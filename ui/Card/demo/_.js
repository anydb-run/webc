import './_.styl'
import { $add, $div, $txt } from '@webc.site/web'
import Card from '../_.js'

// Standalone demo for seamless glassmorphic Card grid
export default (dom) => {
  const wrap = $div('CardDemo'),
    status = $div('Status')

  $txt(status, 'Pick a card')
  const [, un_card] = Card(
    wrap,
    [
      ['Box', 'Modal popup with backdrop and Esc'],
      ['Copy', 'Compact icon copy button'],
      ['Tab', 'Concave seamless tab switcher'],
      ['Search', 'Command palette search modal']
    ],
    ([name]) => $txt(status, 'Selected: ' + name)
  )

  $add(wrap, status)
  $add(dom, wrap)

  return () => un_card()
}
