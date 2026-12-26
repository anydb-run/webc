import './_.styl'
import '../../_demo/_.js'
import '../../Btn/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $btn, $div, $on, $svg, $txt, $unRoot } from '../../dom/_.js'
import { onDetach } from '../../dom/detach.js'
import { ramp } from '../../ease/_.js'
import { rgbCss } from '../../wgpu/draft/_.js'
import Dim3d from '../_.js'

const INK = [0.086, 0.314, 0.761],
  SPAN = 128,
  SPEC_LI = [
    [22.6, -12, 16, 0],
    [22.6, 12, 32, 0],
    [-40, 29, 28, 0, 'Ø ']
  ],
  line = (x1, y1, x2, y2, cls = '') => {
    const el = $svg('line')
    el.setAttribute('x1', x1)
    el.setAttribute('y1', -y1)
    el.setAttribute('x2', x2)
    el.setAttribute('y2', -y2)
    if (cls) el.setAttribute('class', cls)
    return el
  },
  guideSvg = () => {
    const svg = $svg('svg')
    svg.setAttribute('class', 'DimGuide')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('viewBox', '-64 -64 128 128')
    svg.style.stroke = rgbCss(INK)
    const circle = $svg('circle')
    circle.setAttribute('cx', -10)
    circle.setAttribute('cy', 0)
    circle.setAttribute('r', 14)
    svg.append(
      circle,
      line(20, -20, 20, 28),
      line(10, -20, 24, -20),
      line(10, -4, 24, -4),
      line(10, 28, 24, 28),
      line(-10, 26, -24, 26),
      line(-24, 26, -40, 26)
    )
    return svg
  }

export default (dom) => {
  const wrap = $div('DemoCol Dim3dDemo'),
    stage = $div('Stage'),
    btn = $btn('Btn Main'),
    prog_li = new Float32Array(SPEC_LI.length),
    [update, unmount] = Dim3d(stage, SPEC_LI, {
      span: SPAN,
      font_size: 4.4,
      ink: INK
    })
  $add(stage, guideSvg())
  $add(wrap, stage, btn)
  $add(dom, wrap)

  let raf = 0,
    start = 0,
    unit = 1
  const draw = (now) => {
      const t = Math.min(1, (now - start) / 1400)
      prog_li[0] = ramp(t, 0.05, 0.45)
      prog_li[1] = ramp(t, 0.25, 0.72)
      prog_li[2] = ramp(t, 0.45, 0.92)
      update(prog_li, unit, 0.88)
      raf = t < 1 ? requestAnimationFrame(draw) : 0
    },
    stopRaf = () => {
      if (!raf) return
      cancelAnimationFrame(raf)
      raf = 0
    },
    play = () => {
      stopRaf()
      unit = (stage.getBoundingClientRect().width || 160) / 64
      start = performance.now()
      update(prog_li.fill(0), unit, 0)
      raf = requestAnimationFrame(draw)
    },
    un_li = [
      stopRaf,
      unmount,
      $on(btn, 'tap', play),
      $i18n((replay) => $txt(btn, replay))
    ],
    un_demo = $unRoot(wrap, un_li)

  un_li.push(onDetach(wrap, un_demo))
  play()
  return un_demo
}
