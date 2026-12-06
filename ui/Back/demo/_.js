import './_.styl'
import { $add, $div, $txt } from '@webc.site/web'
import Back from '../_.js'

// Standalone demo for circular frosted-glass Back button
export default (dom) => {
  const wrap = $div('BackDemo'),
    msg = $div('Msg')

  let count = 0
  $txt(msg, 'Tap back button')
  const un_back = Back(wrap, '', () => {
    ++count
    $txt(msg, 'Back tapped (' + count + ')')
  })

  $add(wrap, msg)
  $add(dom, wrap)

  return () => un_back()
}
