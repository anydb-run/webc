import './_.styl'
import '../../Btn/_.js'
import { $add, $btn, $div, $on, $txt } from '@webc.site/web'
import Box from '../_.js'

// Standalone demo for modal popup with Esc, backdrop, and close button
export default (dom) => {
  const wrap = $div('BoxDemo'),
    btn_open = $btn('Btn')

  $txt(btn_open, 'Open Box')
  $add(wrap, btn_open)
  $add(dom, wrap)

  let active_close = null

  const openPop = () => {
      active_close?.()
      active_close = Box(
        (card, boxClose) => {
          const title = $div('Title'),
            desc = $div('Desc'),
            ok = $btn('Btn')
          $txt(title, 'Box Modal')
          $txt(desc, 'Press Esc, tap backdrop, or tap X to close.')
          $txt(ok, 'OK')
          $add(card, title, desc, ok)
          const un_ok = $on(ok, 'tap', boxClose)
          return () => un_ok()
        },
        dom,
        '',
        () => {
          active_close = null
        }
      )
    },
    un_open = $on(btn_open, 'tap', openPop)

  return () => {
    active_close?.()
    un_open()
  }
}
