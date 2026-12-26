import './_.styl'
import '../../Badge/_.js'
import '../../Btn/_.js'
import '../../_demo/_.js'
import {
  $add,
  $btn,
  $div,
  $on,
  $span,
  $txt,
  $un,
  $unRoot
} from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import { confirmMount } from '../../Confirm/_.js'
import { boxDialog, boxScope } from '../_.js'

export default (dom) => {
  const wrap = $div('DemoRow BoxDemo'),
    btn_open = $btn('Btn Main'),
    btn_wide = $btn('Btn'),
    [openBox, close] = boxScope((wide) =>
      boxDialog(
        (card, done) => {
          const tag = $span('Badge Main')
          $add(card, tag)
          const [init, drop] = confirmMount(card, done),
            off = $i18n(
              (badge, badge_wide, title, title_wide, desc, cancel, ok) => {
                $txt(tag, wide ? badge_wide : badge)
                init(wide ? title_wide : title, desc, ok, cancel)
              }
            )
          return $un([drop, off])
        },
        wide ? 'Wide BoxDemoPop' : 'BoxDemoPop',
        dom
      )
    )
  $add(wrap, btn_open, btn_wide)
  $add(dom, wrap)
  return $unRoot(wrap, [
    $i18n((open, wide) => {
      $txt(btn_open, open)
      $txt(btn_wide, wide)
    }),
    close,
    $on(btn_open, 'tap', () => openBox(false)),
    $on(btn_wide, 'tap', () => openBox(true))
  ])
}
