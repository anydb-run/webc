import './_.styl'
import { $svg } from '../dom/_.js'
import { clamp, mix } from '../ease/_.js'
import { rgbCss } from '../wgpu/draft/_.js'

// Spec tuple: [x, y, value_units, align, prefix]
// Align: 0 = start, 1 = middle, 2 = end
const ANCHOR_LI = ['start', 'middle', 'end']

// Reusable SVG engineering-drafting dimension callout overlay synchronized
// with a WebGPU drawing plane. Renders crisp tabular numerals with zero GPU cost.
export default (
  host,
  spec_li,
  {
    span = 128,
    font_size = 3.25,
    ink,
    flip_y = true,
    count = true,
    slide = 1.6,
    decimals = 2
  } = {}
) => {
  const half = span / 2,
    svg = $svg('svg'),
    text_li = [],
    last_li = new Float32Array(spec_li.length)
  last_li.fill(-1)

  svg.setAttribute('class', 'Dim3d')
  svg.setAttribute('data-3d', 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('viewBox', -half + ' ' + -half + ' ' + span + ' ' + span)
  if (ink) svg.style.fill = rgbCss(ink)

  for (const [x, y, , align = 0] of spec_li) {
    const t = $svg('text'),
      sy = flip_y ? -y : y
    t.setAttribute('x', x)
    t.setAttribute('y', sy)
    t.setAttribute('font-size', font_size)
    t.setAttribute('text-anchor', ANCHOR_LI[align] || ANCHOR_LI[0])
    t.setAttribute('dominant-baseline', 'central')
    t.style.opacity = 0
    svg.append(t)
    text_li.push(t)
  }

  let mounted = false,
    last_unit = -1,
    last_alpha = -1

  // Update each callout from progress array (0..1) and live scale factor.
  // Returns true when any DOM state changed.
  const update = (prog_li, unit = 1, alpha = 1) => {
      let visible = false
      for (let i = 0; i < spec_li.length; ++i) {
        if (clamp(prog_li[i] || 0) * alpha > 0.002) {
          visible = true
          break
        }
      }
      if (!visible) {
        if (mounted) {
          svg.remove()
          mounted = false
          last_li.fill(-1)
          last_unit = last_alpha = -1
        }
        return false
      }
      if (!mounted) {
        host.append(svg)
        mounted = true
      }
      const unit_changed = Math.abs(unit - last_unit) > 0.001,
        alpha_changed = Math.abs(alpha - last_alpha) > 0.001
      if (unit_changed) last_unit = unit
      if (alpha_changed) last_alpha = alpha
      let dirty = false
      for (let i = 0; i < spec_li.length; ++i) {
        const p = clamp(prog_li[i] || 0),
          k = p >= 0.99 ? 1 : p,
          a = k * alpha
        if (
          !unit_changed &&
          !alpha_changed &&
          Math.abs(k - last_li[i]) <= 0.001
        )
          continue
        last_li[i] = k
        dirty = true
        const t = text_li[i]
        if (a <= 0.002) {
          t.style.opacity = 0
          continue
        }
        const [, , value, , prefix = ''] = spec_li[i],
          shown = (value * unit * (count ? k : 1)).toFixed(decimals),
          dx = mix(slide, 0, k)
        t.textContent = prefix + shown
        t.style.opacity = a.toFixed(3)
        t.setAttribute('transform', 'translate(' + dx.toFixed(2) + ' 0)')
      }
      return dirty
    },
    unmount = () => {
      if (mounted) {
        svg.remove()
        mounted = false
      }
      last_li.fill(-1)
      last_unit = last_alpha = -1
    }

  return [update, unmount]
}
