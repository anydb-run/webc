import './_.styl'
import { $add, $b, $div, $on, $txt } from '@webc.site/web'
import { langSet } from '@webc.site/i18n'
import Box from '../_.js'

// Standalone demo for modal popup with Esc, backdrop, and close button
export default (dom) => {
  const wrap = $div('BoxDemo'),
    bar = $div('Bar'),
    btn_open = $b('Btn'),
    btn_zh = $b('Btn'),
    btn_en = $b('Btn')

  $txt(btn_open, 'Open Box')
  $txt(btn_zh, '中文')
  $txt(btn_en, 'English')
  $add(bar, btn_open, btn_zh, btn_en)
  $add(wrap, bar)
  $add(dom, wrap)

  let active_close = null

  const openPop = () => {
      active_close?.()
      active_close = Box(
        (card, boxClose) => {
          const title = $div('Title'),
            desc = $div('Desc'),
            ok = $b('Btn')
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
    un_open = $on(btn_open, 'tap', openPop),
    un_zh = $on(btn_zh, 'tap', () => langSet('zh')),
    un_en = $on(btn_en, 'tap', () => langSet('en'))

  openPop()

  return () => {
    active_close?.()
    un_open()
    un_zh()
    un_en()
  }
}
