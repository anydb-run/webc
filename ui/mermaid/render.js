import { escHtml } from '../scan/_.js'
import {
  ARROW,
  ED_DASH,
  ED_THICK,
  FONT_EDGE,
  FONT_GROUP,
  FONT_NODE,
  GROUP_HDR,
  SH_CIRCLE,
  SH_CYL,
  SH_DIAM,
  SH_ROUND,
  SH_STADIUM,
  SH_SUB
} from './const.js'
import { fmt as f } from './graph.js'
import { nodeStyleAttrs } from './style.js'

const STYLE_CSS =
    '.Mmd{--_card:var(--mmd-card,#fff);--_fg:var(--mmd-fg,var(--c-txt,#1f2328));' +
    '--_sub:var(--mmd-sub,var(--c-sub,#57606a));--_accent:var(--mmd-accent,var(--c-main,#2563eb));' +
    '--_bd:var(--mmd-border,color-mix(in srgb,var(--_fg) 16%,var(--_card)));' +
    '--_ln:var(--mmd-line,color-mix(in srgb,var(--_fg) 42%,var(--_card)));' +
    '--_node:var(--mmd-node,color-mix(in srgb,var(--_card) 95%,var(--_accent)));' +
    '--_grp:var(--mmd-group,color-mix(in srgb,var(--_fg) 2.6%,var(--_card)));' +
    '--_gbd:var(--mmd-group-bd,color-mix(in srgb,var(--_fg) 13%,var(--_card)));' +
    'font-family:var(--font-sans,system-ui,-apple-system,"PingFang SC","Noto Sans SC",sans-serif);' +
    'max-width:100%;height:auto;display:block}' +
    '.MmdN{filter:drop-shadow(0 1px 2px rgba(15,23,42,.06))}',
  rectEl = (x, y, w, h, rx, attrs) =>
    '<rect x="' +
    f(x) +
    '" y="' +
    f(y) +
    '" width="' +
    f(w) +
    '" height="' +
    f(h) +
    '" rx="' +
    f(rx) +
    '"' +
    attrs +
    '/>',
  arrowPath = (x, y, dx, dy, color) => {
    const nx = -dy,
      ny = dx,
      bx = x - dx * ARROW,
      by = y - dy * ARROW,
      hw = ARROW * 0.44
    return (
      '<path d="M' +
      f(x) +
      ',' +
      f(y) +
      'L' +
      f(bx + nx * hw) +
      ',' +
      f(by + ny * hw) +
      'L' +
      f(bx - nx * hw) +
      ',' +
      f(by - ny * hw) +
      'Z" fill="' +
      color +
      '"/>'
    )
  },
  shapeSvg = (n, sa) => {
    const { x, y, w, h, ry, shape } = n,
      cx = x + w / 2,
      cy = y + h / 2,
      base = ' fill="var(--_node)" stroke="var(--_bd)" stroke-width="1.2"' + sa
    if (shape === SH_STADIUM) return rectEl(x, y, w, h, h / 2, base)
    if (shape === SH_ROUND) return rectEl(x, y, w, h, 14, base)
    if (shape === SH_CYL) {
      const rx = w / 2,
        top = y + ry,
        bot = y + h - ry
      return (
        '<path d="M' +
        f(x) +
        ',' +
        f(top) +
        'A' +
        f(rx) +
        ',' +
        f(ry) +
        ' 0 0 1 ' +
        f(x + w) +
        ',' +
        f(top) +
        'V' +
        f(bot) +
        'A' +
        f(rx) +
        ',' +
        f(ry) +
        ' 0 0 1 ' +
        f(x) +
        ',' +
        f(bot) +
        'Z"' +
        base +
        '/>' +
        '<path d="M' +
        f(x) +
        ',' +
        f(top) +
        'A' +
        f(rx) +
        ',' +
        f(ry) +
        ' 0 0 0 ' +
        f(x + w) +
        ',' +
        f(top) +
        '" fill="none" stroke="var(--_bd)" stroke-width="1.1"/>'
      )
    }
    if (shape === SH_DIAM)
      return (
        '<polygon points="' +
        f(cx) +
        ',' +
        f(y) +
        ' ' +
        f(x + w) +
        ',' +
        f(cy) +
        ' ' +
        f(cx) +
        ',' +
        f(y + h) +
        ' ' +
        f(x) +
        ',' +
        f(cy) +
        '"' +
        base +
        '/>'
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
    if (shape === SH_SUB)
      return (
        rectEl(x, y, w, h, 8, base) +
        '<path d="M' +
        f(x + 8) +
        ',' +
        f(y) +
        'V' +
        f(y + h) +
        'M' +
        f(x + w - 8) +
        ',' +
        f(y) +
        'V' +
        f(y + h) +
        '" fill="none" stroke="var(--_bd)" stroke-width="1"/>'
      )
    return rectEl(x, y, w, h, 10, base)
  },
  textLines = (line_li, line_h, cx, cy, attrs, anchor = 'middle') => {
    const start_y = cy - ((line_li.length - 1) * line_h) / 2
    let out = ''
    for (let i = 0; i < line_li.length; ++i)
      out +=
        '<text x="' +
        f(cx) +
        '" y="' +
        f(start_y + i * line_h) +
        '" dy="0.35em" text-anchor="' +
        anchor +
        '"' +
        attrs +
        '>' +
        escHtml(line_li[i]) +
        '</text>'
    return out
  }

export const renderSvg = (layout) => {
  const { w, h, group_li, node_li, edge_li, class_map, style_map } = layout
  let body = ''
  for (const g of group_li)
    body +=
      '<g class="MmdG">' +
      rectEl(
        g.x,
        g.y,
        g.w,
        g.h,
        14,
        ' fill="var(--_grp)" stroke="var(--_gbd)" stroke-width="1"'
      ) +
      textLines(
        g.line_li,
        g.line_h,
        g.x + 14,
        g.y + GROUP_HDR / 2 + 2,
        ' font-size="' + FONT_GROUP + '" font-weight="600" fill="var(--_sub)"',
        'start'
      ) +
      '</g>'
  for (const e of edge_li) {
    const thick = e.style === ED_THICK,
      color = thick ? 'var(--_accent)' : 'var(--_ln)',
      sw = thick ? '2.1' : '1.4',
      dash = e.style === ED_DASH ? ' stroke-dasharray="5 4"' : ''
    body +=
      '<path class="MmdE" d="' +
      e.d +
      '" fill="none" stroke="' +
      color +
      '" stroke-width="' +
      sw +
      '" stroke-linecap="round"' +
      dash +
      '/>'
    if (e.arrow_end) body += arrowPath(e.ex, e.ey, e.edx, e.edy, color)
    if (e.arrow_start) body += arrowPath(e.sx, e.sy, e.sdx, e.sdy, color)
  }
  for (const n of node_li) {
    const [sa, ta] = nodeStyleAttrs(n, class_map, style_map),
      cy = n.y + n.h / 2 + (n.shape === SH_CYL ? n.ry * 0.45 : 0)
    body +=
      '<g class="MmdN">' +
      shapeSvg(n, sa) +
      textLines(
        n.line_li,
        n.line_h,
        n.x + n.w / 2,
        cy,
        ' font-size="' +
          FONT_NODE +
          '" font-weight="500" fill="var(--_fg)"' +
          ta
      ) +
      '</g>'
  }
  for (const e of edge_li) {
    if (!e.label_m) continue
    const [tw, th, line_li, line_h] = e.label_m,
      pw = tw + 12,
      ph = th + 4
    body +=
      '<g class="MmdL">' +
      rectEl(
        e.mx - pw / 2,
        e.my - ph / 2,
        pw,
        ph,
        6,
        ' fill="var(--_card)" stroke="var(--_bd)" stroke-width="0.9"'
      ) +
      textLines(
        line_li,
        line_h,
        e.mx,
        e.my,
        ' font-size="' + FONT_EDGE + '" font-weight="500" fill="var(--_sub)"'
      ) +
      '</g>'
  }
  return (
    '<svg class="Mmd" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    f(w) +
    ' ' +
    f(h) +
    '" width="' +
    f(w) +
    '" role="img"><style>' +
    STYLE_CSS +
    '</style>' +
    body +
    '</svg>'
  )
}
