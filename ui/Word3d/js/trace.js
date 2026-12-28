import {
  WAVE_MARGIN,
  WAVE_SPAN,
  WAVE_RADIUS,
  FOCUS_RADIUS,
  STAGGER,
  LAYER,
  GAP,
  SPACER,
  DECK_LIFT,
  DECK_HOVER,
  HOVER_LIFT,
  DIRECTION,
  FILL,
  FORM,
  FRAME,
  SWEEP,
  ENERGY,
  FOCUS,
  STRENGTH,
  DEFAULT_WORD_STROKE
} from '../../wgpu/draft/letter.js'
import { $svg } from '../../dom/_.js'
import { rgbCss } from '../../wgpu/draft/_.js'
import {
  contourSpans,
  extrudeRibs,
  strokePath,
  tracePath
} from '../../wgpu/geo/svgPath.js'
import { RULE_FADE_START, RULE_FADE_END, SOLID, CLEAR } from './timing.js'
import { writingSpan } from '../../wgpu/geo/pen.js'
import { clamp, mix, ramp } from '../../ease/_.js'
import {
  DX,
  DY,
  INSERT_DX,
  INSERT_DY,
  SQUASH,
  CLEARANCE,
  PAPER_DROP,
  INSERT_LIFT
} from './projection.js'

export default (host, contours, box, theme) => {
  const svg = $svg('svg'),
    top_svg = $svg('svg'),
    frame = $svg('g'),
    paper = $svg('path'),
    insert = $svg('g'),
    insert_front = $svg('path'),
    insert_rear = $svg('path'),
    insert_braces = $svg('path'),
    [left, top, width, height] = box,
    rule = $svg('rect'),
    dy = height * DY,
    span = height * Math.hypot(DX, DY),
    i_dy = height * INSERT_DY,
    i_span = height * Math.hypot(INSERT_DX, INSERT_DY),
    all_d = contours.map(([d]) => d).join(''),
    stroke_w = theme?.word_stroke ?? DEFAULT_WORD_STROKE,
    letters = []
  if (theme?.ink) svg.style.stroke = top_svg.style.stroke = rgbCss(theme.ink)
  paper.setAttribute('d', all_d)
  insert_front.setAttribute('d', all_d)
  insert_rear.setAttribute('d', all_d)
  insert_front.setAttribute('stroke-width', height * stroke_w * 0.82)
  insert_rear.setAttribute('stroke-width', height * stroke_w * 0.68)
  insert_braces.setAttribute('stroke-width', height * stroke_w * 0.56)
  insert_rear.style.opacity = 0.45
  insert_braces.style.opacity = 0.65
  insert.append(insert_rear, insert_braces, insert_front)
  paper.setAttribute('stroke-width', height * stroke_w * 0.78)
  rule.setAttribute('y', top + height * 1.035)
  rule.setAttribute('rx', height * 0.026)
  rule.setAttribute('height', height * 0.052)
  rule.setAttribute('stroke-width', height * stroke_w * 0.68)
  rule.setAttribute('fill', 'none')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('viewBox', box.join(' '))
  svg.append(rule, paper, insert)
  // Keep upper wireframe above the canvas so middle spacer never clips it.
  top_svg.setAttribute('class', 'Top')
  top_svg.setAttribute('aria-hidden', 'true')
  top_svg.setAttribute('viewBox', box.join(' '))
  top_svg.append(frame)

  const build = () => {
    let glyph
    for (const [d, center, inner] of contours) {
      if (!inner) {
        const group = $svg('g'),
          rear = $svg('g'),
          braces = $svg('path')
        rear.setAttribute('stroke-width', height * stroke_w * 0.82)
        braces.setAttribute('stroke-width', height * stroke_w * 0.62)
        group.append(rear, braces)
        frame.append(group)
        glyph = { group, rear, braces, center, lines: [] }
        letters.push(glyph)
      }
      const front = strokePath(d),
        back = front.cloneNode()
      glyph.rear.append(back)
      glyph.group.append(front)
      glyph.lines.push([front, back, inner])
    }
    for (const letter of letters) {
      const bounds = letter.lines[0][0].getBBox(),
        x = (bounds.x - left) / width,
        extent = bounds.width / width,
        span_li = contourSpans(letter.lines.length)
      letter.window = writingSpan(x, x + extent)
      for (let j = 0; j < letter.lines.length; ++j)
        letter.lines[j].push(span_li[j])
    }
  }

  let last_pen,
    last_rise,
    last_layer,
    last_gap,
    last_spacer,
    last_fill,
    side,
    rib_side,
    i_rib_side,
    last_wave,
    last_focus,
    last_strength,
    rtl = false
  return (params) => {
    if (!params || (params[FILL] === 1 && !params[LAYER])) {
      svg.remove()
      top_svg.remove()
      return
    }
    if (!svg.parentNode) {
      host.append(svg, top_svg)
      rtl = host.matches(':dir(rtl)')
    }
    if (!letters.length) build()
    const pen = params[FORM],
      rise = params[FRAME],
      layer = params[LAYER],
      gap = params[GAP],
      spacer = params[SPACER],
      fill = params[FILL],
      direction = params[DIRECTION],
      wave = params[SWEEP],
      focus = params[FOCUS],
      strength = params[STRENGTH],
      dx = -direction * height * DX,
      i_dx = -direction * height * INSERT_DX,
      scale = 1 - SQUASH * rise,
      raised = rise !== last_rise || direction !== side || layer !== last_layer,
      reacting =
        raised ||
        wave !== last_wave ||
        focus !== last_focus ||
        strength !== last_strength
    if (last_pen !== pen) {
      const length = width * Math.min(1, pen / RULE_FADE_START)
      rule.setAttribute('x', left + (rtl ? width - length : 0))
      rule.setAttribute('width', length)
      rule.style.opacity =
        0.78 * (1 - ramp(pen, RULE_FADE_START, RULE_FADE_END))
      for (const {
        window: [start, duration],
        lines
      } of letters) {
        const t = clamp((pen - (rtl ? 1 - start - duration : start)) / duration)
        for (const [front, back, , [c_start, c_dur]] of lines) {
          const u = clamp((t - c_start) / c_dur)
          tracePath(front, u)
          tracePath(back, u)
        }
      }
      last_pen = pen
    }
    if (gap !== last_gap || direction !== side) {
      paper.setAttribute(
        'transform',
        'translate(0 ' + height * PAPER_DROP * gap + ')'
      )
      insert.setAttribute(
        'transform',
        'translate(' + -dx * 0.5 * gap + ' ' + -height * INSERT_LIFT * gap + ')'
      )
      insert_rear.setAttribute(
        'transform',
        'translate(' + i_dx * gap + ' ' + i_dy * gap + ')'
      )
      if (gap && direction !== i_rib_side) {
        const all_lines = letters.flatMap((l) => l.lines)
        insert_braces.setAttribute('d', extrudeRibs(all_lines, i_dx, i_dy))
        i_rib_side = direction
      }
      insert_braces.style.strokeDasharray = i_span * gap + ' ' + height
      last_gap = gap
      last_spacer = undefined
    }
    if (spacer !== last_spacer) {
      insert.style.opacity = 0.68 * gap * (1 - spacer * 0.85)
      last_spacer = spacer
    }
    if (raised) {
      const y =
        (1 - scale) * (top + height / 2) -
        (scale * dy * rise) / 2 -
        height * (DECK_LIFT + CLEARANCE) * layer
      frame.setAttribute(
        'transform',
        'matrix(1 0 0 ' + scale + ' ' + -dx * (rise / 2 + layer) + ' ' + y + ')'
      )
      paper.style.opacity = 0.36 * ramp(layer, 0, 0.14)
      for (const { rear, braces, lines } of letters) {
        rear.setAttribute(
          'transform',
          'translate(' + dx * rise + ' ' + dy * rise + ')'
        )
        if (rise && direction !== rib_side)
          braces.setAttribute('d', extrudeRibs(lines, dx, dy))
        braces.style.strokeDasharray = span * rise + ' ' + height
        // Keep the upper solid skeleton hollow and readable (matching the right-side 3D logo).
        rear.style.opacity = rise * 0.45
        braces.style.opacity = rise * 0.7
      }
      if (rise) rib_side = direction
      last_rise = rise
      last_layer = layer
      side = direction
    }
    if (reacting) {
      const lift = (-height * mix(HOVER_LIFT, DECK_HOVER, layer)) / scale
      for (const { group, center } of letters) {
        const d = direction > 0 ? center : 1 - center,
          beat =
            params[ENERGY] *
            ramp(
              Math.abs(d - (WAVE_SPAN * wave - WAVE_MARGIN)),
              WAVE_RADIUS,
              0
            ),
          hover = strength * ramp(Math.abs(focus - center), FOCUS_RADIUS, 0)
        group.setAttribute('transform', 'translate(0 ' + lift * hover + ')')
        group.setAttribute(
          'stroke-width',
          height * stroke_w * (1 + 0.85 * beat + 0.55 * hover)
        )
      }
      last_wave = wave
      last_focus = focus
      last_strength = strength
    }
    if (fill !== last_fill) {
      frame.style.opacity = 1 - ramp(fill, SOLID - STAGGER, CLEAR)
      last_fill = fill
    }
  }
}
