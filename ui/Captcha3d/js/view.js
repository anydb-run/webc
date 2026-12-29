import {
  $add,
  $attr,
  $btn,
  $div,
  $label,
  $new,
  $span,
  $txt
} from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import { FIRE_X, FIRE_Y } from './rail.js'
import { AIM_MASK, TOP, TICK_COUNT } from './rule.js'
import { locate } from './geometry.js'

// Accessible DOM shell, labels and hit targets over the pure WebGPU scene.
export default (root) => {
  const timer = $div('FlightTimer'),
    label = $span(),
    gauge = $div('FlightGauge'),
    rail = $div('FlightRail'),
    button = $btn('FlightButton'),
    fire = $div('FlightFire'),
    caption = $span(),
    key = $new('kbd'),
    slide = $div('FlightSlide'),
    footer = $div('FlightCaption'),
    guide = $div('FlightGuide')
  for (const el of [label, caption, slide, guide]) $attr(el, 'dir', 'auto')
  $attr(guide, 'role', 'status')
  $add(footer, fire, slide)
  $add(root.parentNode, footer)
  $attr(rail, 'role', 'slider')
  $attr(rail, 'tabindex', '-1')
  $attr(rail, 'aria-valuemin', '0')
  $attr(rail, 'aria-valuemax', AIM_MASK)
  locate(button, FIRE_X, FIRE_Y + TOP)
  $attr(button, 'aria-keyshortcuts', 'F')
  $attr(key, 'aria-hidden', 'true')
  $txt(key, 'F')
  $add(fire, caption, key)
  $attr(gauge, 'role', 'progressbar')
  $add(timer, label, gauge)
  $add(root, rail, button, timer, guide)
  let percent
  const un = $i18n((timer_text, fire_text, slide_text, guide_text) => {
      $label(gauge, timer_text)
      $txt(label, timer_text)
      $txt(caption, fire_text)
      $txt(slide, slide_text)
      $txt(guide, guide_text)
      $label(rail, slide_text)
      $attr(button, 'aria-label', fire_text)
    }),
    paint = (left) => {
      const next = Math.round((100 * left) / TICK_COUNT)
      if (percent === next) return
      percent = next
      $attr(gauge, 'aria-valuenow', next)
    }
  return { button, rail, label, paint, un }
}
