import './_.styl'
import '../../Btn/_.js'
import { $add, $btn, $div, $on, $span, $txt } from '@webc.site/web'
import Box from '../_.js'

// Standalone demo showcasing standard and wide frosted modal dialogs
export default (dom) => {
  const wrap = $div('BoxDemo'),
    btn_open = $btn('Btn Main'),
    btn_wide = $btn('Btn')

  $txt(btn_open, 'Open Box')
  $txt(btn_wide, 'Wide Box')
  $add(wrap, btn_open, btn_wide)
  $add(dom, wrap)

  let active_close = null

  const openPop = (wide = false) => {
      active_close?.()
      active_close = Box(
        (card, boxClose) => {
          const badge = $span('Badge'),
            title = $div('Title'),
            desc = $div('Desc'),
            act = $div('Act'),
            cancel = $btn('Btn'),
            ok = $btn('Btn Main')

          $txt(badge, wide ? 'Wide Modal' : 'Modal')
          $txt(title, wide ? 'Wide Box Modal' : 'Box Modal')
          $txt(desc, 'Press Esc, tap backdrop, or click × below to close.')
          $txt(cancel, 'Cancel')
          $txt(ok, 'Confirm')
          $add(act, cancel, ok)
          $add(card, badge, title, desc, act)

          const un_cancel = $on(cancel, 'tap', boxClose),
            un_ok = $on(ok, 'tap', boxClose)
          return () => {
            un_cancel()
            un_ok()
          }
        },
        dom,
        wide ? 'Wide BoxDemoPop' : 'BoxDemoPop',
        () => {
          active_close = null
        }
      )
    },
    un_open = $on(btn_open, 'tap', () => openPop(false)),
    un_wide = $on(btn_wide, 'tap', () => openPop(true))

  return () => {
    active_close?.()
    un_open()
    un_wide()
  }
}
