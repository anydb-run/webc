import '../../Btn/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $rm, $span, $toggle, $txt, $un } from '../_.js'
import { $i18n } from '@webc.site/i18n'

// Interactive demo showcasing dom primitives ($div, $btn, $txt, $toggle, $on, $un)
export default (dom) => {
  const wrap = $div('DemoRow'),
    btn = $btn('Btn'),
    badge = $span('DemoMsg')

  let count = 0,
    lbl = '',
    msg_fn = () => ''

  const sync = () => {
    $txt(btn, lbl)
    $toggle(btn, 'Main', count % 2 === 1)
    $txt(badge, msg_fn(count))
  }

  $add(wrap, btn, badge)
  $add(dom, wrap)

  return $un(
    [
      $on(btn, 'tap', () => {
        ++count
        sync()
      }),
      $i18n((tap, count_msg) => {
        lbl = tap
        msg_fn = count_msg
        sync()
      })
    ],
    () => $rm(dom, wrap)
  )
}
