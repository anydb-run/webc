import './_.styl'
import '../../Btn/_.js'
import { $add, $btn, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Pop from '../_.js'

// Standalone demo for directional glassmorphic tooltip popovers
export default (dom) => {
  const wrap = $div('PopDemo'),
    pos_li = ['top', 'bottom', 'left', 'right'],
    refs = {},
    un_li = []

  $add(dom, wrap)

  pos_li.forEach((pos) => {
    const ref = { btn: null, tip_el: null }
    refs[pos] = ref
    const [, un] = Pop(
      wrap,
      (trig) => {
        ref.btn = $btn('Btn')
        $add(trig, ref.btn)
      },
      (tip_el) => {
        ref.tip_el = tip_el
      },
      { pos }
    )
    un_li.push(un)
  })

  un_li.push(
    $i18n((top, bottom, left, right, tip) => {
      const lbl_map = { top, bottom, left, right }
      for (const [pos, { btn, tip_el }] of Object.entries(refs)) {
        if (btn) $txt(btn, lbl_map[pos])
        if (tip_el) $txt(tip_el, tip(lbl_map[pos]))
      }
    })
  )

  return $un(un_li, () => $rm(dom, wrap))
}
