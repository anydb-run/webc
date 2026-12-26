import {
  $add,
  $attr,
  $b,
  $btn,
  $div,
  $img,
  $label,
  $new,
  $span,
  $toggle,
  $txt
} from '../../dom/_.js'
import { $i18n, LANG } from '../../$i18n/_.js'
import { warpScale } from './render.js'
import dash from '../res/dash.svg' with { type: 'text' }
import jet from '../res/jet.svg' with { type: 'text' }
import track from '../res/rail.svg' with { type: 'text' }
import sight from '../res/trigger.svg' with { type: 'text' }
import { COUNT, HEIGHT, HP, WIDTH, rays, TICKS, TICK_MS } from './motion.js'

const svgUrl = (svg) => 'data:image/svg+xml,' + encodeURIComponent(svg),
  asset = (cls, svg) => {
    const img = $img(cls)
    $attr(img, 'src', svgUrl(svg))
    $attr(img, 'alt', '')
    $attr(img, 'draggable', 'false')
    return img
  },
  keycap = (text) => {
    const el = $new('kbd')
    $attr(el, 'aria-hidden', 'true')
    $txt(el, text)
    return el
  },
  locate = (el, x, y) => {
    el.style.left = (x * 100) / WIDTH + '%'
    el.style.top = (y * 100) / HEIGHT + '%'
  },
  // A static projection keeps the shape visible before GPU startup and in reduced motion.
  pod = (root, index) => {
    const wrap = $div('FlightPod'),
      hp = $div('FlightHp'),
      bar = $b(),
      glyph = $new('canvas')
    glyph.width = glyph.height = 48
    const ctx = glyph.getContext('2d'),
      image = ctx.createImageData(48, 48)
    const load = (points, yaw) => {
      const { data } = image,
        c = Math.cos(yaw),
        s = Math.sin(yaw)
      data.fill(0)
      for (let k = 4 * index; k < points.length; k += COUNT * 4) {
        const u = points[k] - 128,
          w = points[k + 2] - 128,
          zoom = 180 / (960 - (s * u + c * w)),
          x = Math.round(23.5 + (c * u - s * w) * zoom),
          y = Math.round(23.5 + (points[k + 1] - 128) * zoom),
          power = points[k + 3] ** 2 / 190
        for (let v = -1; v <= 1; ++v)
          for (let u = -1; u <= 1; ++u) {
            const p = ((y + v) * 48 + x + u) * 4
            data[p] = 202
            data[p + 1] = 244
            data[p + 2] = 255
            data[p + 3] += power / (1 + 3 * (u * u + v * v))
          }
      }
      ctx.putImageData(image, 0, 0)
    }
    $add(hp, bar)
    $add(wrap, glyph, hp)
    $add(root, wrap)
    let prevX, prevY, health, lit, scale, landed
    const draw = ({ x, y, hp, flash, warp, lead }, tick, reduced, progress) => {
      const age = tick - warp,
        size = reduced ? 1 : warpScale(age),
        glow = lead && age >= 5 && age < 19
      if (scale !== size) {
        wrap.style.scale = size
        scale = size
      }
      if (landed !== glow) {
        $toggle(wrap, 'Arrived', glow)
        landed = glow
      }
      if (prevX !== x || prevY !== y) {
        locate(wrap, x, y)
        prevX = x
        prevY = y
      }
      const remaining = hp - progress
      if (health !== remaining) {
        $toggle(bar, 'Recover', remaining > health && remaining - health < 1)
        bar.style.width = (remaining * 100) / HP + '%'
        $toggle(wrap, 'Gone', !hp)
        health = remaining
      }
      const hit = tick - flash < 3
      if (lit !== hit) {
        $toggle(wrap, 'Hit', hit)
        lit = hit
      }
    }
    return { load, draw }
  }

export default (root, reduced) => {
  const timer = $div('FlightTimer'),
    time = $b(),
    label = $span(),
    gauge = $div('FlightGauge'),
    level = $b(),
    rail = $div('FlightRail'),
    button = $btn('FlightButton'),
    jet_el = asset('FlightJet', jet),
    line = $div('FlightBeam'),
    fire = $div('FlightFire'),
    caption = $span(),
    slide = $div('FlightSlide'),
    footer = $div('FlightCaption'),
    guide = $div('FlightGuide')
  for (const el of [label, caption, slide, guide]) $attr(el, 'dir', 'auto')
  $add(footer, fire, slide)
  $add(root.parentNode, footer)
  $attr(rail, 'role', 'slider')
  $attr(rail, 'tabindex', '-1')
  $attr(rail, 'aria-valuemin', '0')
  $attr(rail, 'aria-valuemax', '127')
  $attr(button, 'aria-keyshortcuts', 'F')
  $add(fire, caption, keycap('F'))
  $add(button, asset('', sight))
  $add(gauge, level)
  $attr(timer, 'role', 'timer')
  $add(timer, label, gauge, time)
  $attr(line, 'style', '--dash:url("' + svgUrl(dash) + '")')
  $add(root, line)
  const draw_li = Array.from({ length: COUNT }, (_, i) => pod(root, i))
  $add(root, asset('FlightTrack', track), jet_el, rail, button, timer, guide)
  let format, seconds
  const un = $i18n((timer_text, fire_text, slide_text, guide_text) => {
      format = new Intl.NumberFormat(LANG || undefined, {
        minimumIntegerDigits: 2
      })
      seconds = undefined
      $txt(label, timer_text)
      $txt(caption, fire_text)
      $txt(slide, slide_text)
      $txt(guide, guide_text)
      $label(rail, slide_text)
      $label(button, fire_text)
    }),
    load = (points, angles) => {
      for (let i = 0; i < COUNT; ++i) draw_li[i].load(points, angles[i])
    },
    paint = ({ fleet, tick, reach, firing, beam, progress }, input) => {
      const aim = input & 127,
        { x, y, angle } = rays[aim],
        left = TICKS - tick
      const next = Math.ceil((left * TICK_MS) / 1000)
      if (format && seconds !== next) {
        seconds = next
        $txt(time, format.format(0) + ':' + format.format(next))
        $toggle(timer, 'Warn', next <= 10 && next > 5)
        $toggle(timer, 'Low', next <= 5)
      }
      level.style.width = (100 * left) / TICKS + '%'
      locate(jet_el, x, y)
      locate(line, x, y)
      const length = reach / Math.cos(angle) - (firing ? 0 : 7)
      line.style.height = (length * 100) / HEIGHT + '%'
      line.style.rotate = angle + 'rad'
      jet_el.style.rotate = angle + 'rad'
      $toggle(line, 'On', firing)
      for (let i = 0; i < COUNT; ++i)
        draw_li[i].draw(
          fleet[i],
          tick,
          reduced?.matches,
          fleet[i] === beam ? progress : 0
        )
    }
  return { button, rail, load, paint, un }
}
