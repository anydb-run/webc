import './_.styl'
import '../../Btn/_.js'
import { $add, $btn, $div, $txt } from '@webc.site/web'
import Pop from '../_.js'

// Standalone demo for directional glassmorphic tooltip popovers
export default (dom) => {
  const wrap = $div('PopDemo'),
    pos_li = ['top', 'bottom', 'left', 'right'],
    un_li = []

  $add(dom, wrap)

  pos_li.forEach((pos) => {
    const [, un] = Pop(
      wrap,
      (trig) => {
        const btn = $btn('Btn')
        $txt(btn, pos)
        $add(trig, btn)
      },
      (tip) => $txt(tip, 'Pop: ' + pos),
      pos
    )
    un_li.push(un)
  })

  return () => un_li.forEach((un) => un())
}
