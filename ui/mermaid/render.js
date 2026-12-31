import { escHtml } from '../scan/_.js'
import {
  ARROW,
  ED_DASH,
  ED_THICK,
  FONT_DETAIL,
  FONT_EDGE,
  FONT_NODE,
  TITLE_INSET,
  SH_CIRCLE,
  SH_CYL,
  SH_DIAM,
  SH_ROUND,
  SH_STADIUM,
  SH_SUB
} from './const.js'
import { fmt as f, point } from './graph.js'
import { nodeStyleAttrs } from './style.js'

let mask_id = 0

const styleCss = () =>
    '.Mmd{--_accent:var(--mmd-accent,var(--c-main,#285cde));' +
    'font-family:var(--font-sans,system-ui);' +
    'max-width:100%;height:auto;display:block}' +
    '.Mmd text{text-anchor:middle;unicode-bidi:plaintext;font-size:' +
    FONT_NODE +
    'px;font-weight:600;fill:var(--mmd-fg,#191c24)}' +
    '.Mmd .MmdN text+text{font-size:' +
    FONT_DETAIL +
    'px;font-weight:400;fill:var(--mmd-sub,#585e6a)}' +
    '.Mmd .MmdG text{direction:ltr;unicode-bidi:isolate;text-anchor:start}' +
    '.Mmd .MmdL text{font-size:' +
    FONT_EDGE +
    'px;fill:currentColor}',
  frame = ' stroke="var(--mmd-border,#d6d6d6)"',
  bounds = (x, y, w, h) =>
    ' x="' +
    f(x) +
    '" y="' +
    f(y) +
    '" width="' +
    f(w) +
    '" height="' +
    f(h) +
    '"',
  rectStart = (x, y, w, h, rx) =>
    '<rect' + bounds(x, y, w, h) + ' rx="' + rx + '"',
  rectEl = (x, y, w, h, rx, attrs) => rectStart(x, y, w, h, rx) + attrs + '/>',
  path = (d, attrs) => '<path d="' + d + '"' + attrs + '/>',
  arrowPath = (x, y, dx, dy, color) => {
    const bx = x - dx * ARROW,
      by = y - dy * ARROW,
      half = ARROW * 0.46
    return path(
      'M' +
        point(x, y) +
        'L' +
        point(bx - dy * half, by + dx * half) +
        ' ' +
        point(bx + dy * half, by - dx * half) +
        'Z',
      ' fill="' + color + '"'
    )
  },
  shapeSvg = ({ x, y, w, h, ry, shape }, sa) => {
    const cx = x + w / 2,
      cy = y + h / 2,
      base = ' fill="var(--mmd-node,var(--mmd-card,#fff))"' + frame + sa,
      inside = ' fill="none"' + frame
    if (shape === SH_CYL) {
      const top = y + ry,
        bot = y + h - ry,
        start = 'M' + point(x, top),
        arc = 'A' + point(w / 2, ry) + ' 0 0 ',
        right = point(x + w, top)
      return (
        path(
          start +
            arc +
            '1 ' +
            right +
            'V' +
            f(bot) +
            arc +
            '1 ' +
            point(x, bot) +
            'Z',
          base
        ) + path(start + arc + '0 ' + right, inside)
      )
    }
    if (shape === SH_DIAM)
      return path(
        'M' +
          point(cx, y) +
          'L' +
          point(x + w, cy) +
          ' ' +
          point(cx, y + h) +
          ' ' +
          point(x, cy) +
          'Z',
        base
      )
    if (shape === SH_CIRCLE)
      return (
        '<circle cx="' +
        f(cx) +
        '" cy="' +
        f(cy) +
        '" r="' +
        f(w / 2) +
        '"' +
        base +
        '/>'
      )
    if (shape === SH_SUB) {
      const bar = (left) => 'M' + point(left, y) + 'V' + f(y + h)
      return (
        rectEl(x, y, w, h, 7, base) + path(bar(x + 8) + bar(x + w - 8), inside)
      )
    }
    const radius = shape === SH_STADIUM ? f(h / 2) : shape === SH_ROUND ? 14 : 7
    return rectEl(x, y, w, h, radius, base)
  },
  textLines = (line_li, line_h, cx, cy, attrs = '') => {
    const start_y = cy - ((line_li.length - 1) * line_h) / 2
    let out = ''
    for (const [i, line] of line_li.entries())
      out +=
        '<text x="' +
        f(cx) +
        '" y="' +
        f(start_y + i * line_h) +
        '" dy="0.35em"' +
        attrs +
        '>' +
        escHtml(line) +
        '</text>'
    return out
  },
  edgeSvg = (e) => {
    const thick = e.style === ED_THICK,
      color = thick ? 'var(--_accent)' : 'var(--mmd-line,#818a99)',
      sw = thick ? '2.1' : '1.4',
      dash = e.style === ED_DASH ? ' stroke-dasharray="5 4"' : ''
    let out = path(
      e.d,
      ' class="MmdE" fill="none" stroke="' +
        color +
        '" stroke-width="' +
        sw +
        '"' +
        dash
    )
    if (e.arrow_end) out += arrowPath(e.ex, e.ey, e.edx, e.edy, color)
    if (e.arrow_start) out += arrowPath(e.sx, e.sy, e.sdx, e.sdy, color)
    return out
  }

export const renderSvg = ({
  left,
  top,
  w,
  h,
  group_li,
  node_li,
  edge_li,
  class_map,
  style_map
}) => {
  let body = ''
  for (const g of group_li) {
    const t = g.title
    body +=
      '<g class="MmdG">' +
      rectEl(
        g.x,
        g.y,
        g.w,
        g.h,
        12,
        (g.nested ? ' fill="var(--mmd-group,#f7f7f7)"' : ' fill="none"') + frame
      ) +
      rectEl(
        t.x,
        t.y + (t.h - FONT_NODE) / 2,
        3.5,
        FONT_NODE,
        1.75,
        ' fill="var(--_accent)"'
      ) +
      textLines(t.line_li, t.line_h, t.x + TITLE_INSET, t.y + t.h / 2) +
      '</g>'
  }
  // Knock out the connectors so transparent labels reveal the page behind them.
  let edge = '',
    cut = '',
    label = ''
  for (const e of edge_li) {
    edge += edgeSvg(e)
    if (!e.label_m) continue
    const [pw, ph, line_li, line_h] = e.label_m,
      plate = rectStart(e.mx - pw / 2, e.my - ph / 2, pw, ph, 6)
    cut += plate + '/>'
    label +=
      '<g class="MmdL" color="' +
      (e.style === ED_THICK ? 'var(--_accent)' : 'var(--mmd-sub,#585e6a)') +
      '">' +
      plate +
      ' fill="none" stroke="currentColor" stroke-width="1.4"/>' +
      textLines(line_li, line_h, e.mx, e.my) +
      '</g>'
  }
  if (cut) {
    const id = 'mmdCut' + ++mask_id,
      area = bounds(left, top, w, h)
    edge =
      '<mask id="' +
      id +
      '" maskUnits="userSpaceOnUse"' +
      area +
      ' fill="black"><rect' +
      area +
      ' fill="white"/>' +
      cut +
      '</mask><g mask="url(#' +
      id +
      ')">' +
      edge +
      '</g>'
  }
  body += edge
  for (const n of node_li) {
    const [sa, ta] = nodeStyleAttrs(n, class_map, style_map),
      cy = n.y + n.h / 2 + n.ry * 0.45
    body +=
      '<g class="MmdN">' +
      shapeSvg(n, sa) +
      textLines(n.line_li, n.line_h, n.x + n.w / 2, cy, ta) +
      '</g>'
  }
  return (
    '<svg class="Mmd" xmlns="http://www.w3.org/2000/svg" viewBox="' +
    [left, top, w, h].map(f).join(' ') +
    '" width="' +
    f(w) +
    '" role="img"><style>' +
    styleCss() +
    '</style>' +
    body +
    label +
    '</svg>'
  )
}
