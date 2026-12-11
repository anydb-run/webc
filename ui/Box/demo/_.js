import './_.styl'
import '../../Badge/_.js'
import '../../Btn/_.js'
import '../../_demo/_.js'
import { $add, $btn, $div, $on, $rm, $span, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Box from '../_.js'

// Standalone demo showcasing standard and wide frosted modal dialogs
export default (dom) => {
  const wrap = $div('DemoRow BoxDemo'),
    btn_open = $btn('Btn Main'),
    btn_wide = $btn('Btn')

  $add(wrap, btn_open, btn_wide)
  $add(dom, wrap)

  let active_close = null,
    syncModal = null,
    t = {}

  const openPop = (wide = false) => {
      active_close?.()
      active_close = Box(
        (card, boxClose) => {
          const badge_el = $span('Badge Main'),
            title_el = $div('Title'),
            desc_el = $div('Desc'),
            act = $div('Act'),
            cancel_btn = $btn('Btn'),
            ok_btn = $btn('Btn Main'),
            sync = () => {
              $txt(badge_el, wide ? t.badge_wide : t.badge)
              $txt(title_el, wide ? t.title_wide : t.title)
              $txt(desc_el, t.desc)
              $txt(cancel_btn, t.cancel)
              $txt(ok_btn, t.ok)
            }

          syncModal = sync
          sync()
          $add(act, cancel_btn, ok_btn)
          $add(card, badge_el, title_el, desc_el, act)

          return $un(
            [$on(cancel_btn, 'tap', boxClose), $on(ok_btn, 'tap', boxClose)],
            () => {
              if (syncModal === sync) syncModal = null
            }
          )
        },
        dom,
        {
          cls: wide ? 'Wide BoxDemoPop' : 'BoxDemoPop',
          onClose: () => {
            active_close = null
            syncModal = null
          }
        }
      )
    },
    un_i18n = $i18n(
      (open, wide, badge, badge_wide, title, title_wide, desc, cancel, ok) => {
        t = {
          badge,
          badge_wide,
          title,
          title_wide,
          desc,
          cancel,
          ok
        }
        $txt(btn_open, open)
        $txt(btn_wide, wide)
        syncModal?.()
      }
    ),
    un_open = $on(btn_open, 'tap', () => openPop(false)),
    un_wide = $on(btn_wide, 'tap', () => openPop(true))

  return $un([un_i18n, un_open, un_wide], () => {
    active_close?.()
    $rm(dom, wrap)
  })
}
