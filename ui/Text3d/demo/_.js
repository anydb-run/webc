import palette from './palette.js'
import '../../_demo/_.js'
import './_.styl'
import { $add, $div, $on, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import { mount } from '../../wgpu/_.js'
import { DIRECTION, paramsMake, themeApply } from '../../wgpu/draft/letter.js'
import loop, { NEXT, STOP } from '../../wgpu/loop.js'
import form from '../../Word3d/js/form.js'
import Text3d from '../_.js'

export default (dom) => {
  const root = $div('Text3dDemo'),
    note = $div('DemoMsg'),
    el = $div('Brief')
  $add(root, el, note)
  $add(dom, root)
  return $unRoot(root, [
    $i18n((brief, hint) => {
      $txt(el, brief)
      $txt(note, hint)
    }),
    mount(el, async (device, host, un, keep) => {
      const pose = paramsMake()
      pose[DIRECTION] = 1
      themeApply(pose, palette)
      const [draw, stop, hide, link] = await Text3d(device, host, pose)
      if (!keep(stop)) return
      let age = 0
      const [wake, off] = loop(
        host,
        (dt, reduced, force) => {
          age = Math.min(1, age + dt / 4)
          draw(form(pose, age), force)
          return age < 1 ? NEXT : STOP
        },
        (ready, reduced) => {
          if (!ready || reduced) hide()
        }
      )
      link(wake)
      keep(off)
      return $on(host, 'tap', () => {
        age = 0
        wake()
      })
    })
  ])
}
