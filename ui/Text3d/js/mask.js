import { $lang, $new } from '../../dom/_.js'
import { grapheme } from '../../textSegment/_.js'
import { canvasRelease, canvasSize, pixelScale } from '../../wgpu/gpu.js'
import write from './write.js'
import distance from './distance.js'

// Read actual wrapping, including balanced lines and bidi runs. Paint entire
// lines so the browser keeps ligatures, combining marks and cursive joins.
const lines = (el, box, height) => {
  const node = el.firstChild,
    text = node.data,
    range = document.createRange(),
    rows = [],
    glyphs = []
  for (const { segment, index } of grapheme(text, $lang(el))) {
    if (!segment.trim()) continue
    range.setStart(node, index)
    range.setEnd(node, index + segment.length)
    const rect = range.getBoundingClientRect(),
      row = Math.max(
        0,
        Math.floor((rect.top + rect.height / 2 - box.top) / height)
      ),
      run = (rows[row] ??= [index, 0, box.width, 0])
    glyphs.push([segment, row, rect.left - box.left, rect.right - box.left])
    run[1] = index + segment.length
    run[2] = Math.min(run[2], rect.left - box.left)
    run[3] = Math.max(run[3], rect.right - box.left)
  }
  return [rows, glyphs]
}

export default (device, el, canvas, params) => {
  const box = el.getBoundingClientRect(),
    css = getComputedStyle(el),
    em = parseFloat(css.fontSize),
    line = parseFloat(css.lineHeight) || em * 1.5,
    text = el.firstChild?.data
  if (
    el.childNodes.length !== 1 ||
    el.firstChild.nodeType !== 3 ||
    !text?.trim() ||
    !box.width ||
    !box.height
  )
    return
  const [rows, glyphs] = lines(el, box, line),
    mask = $new('canvas')
  canvasSize(canvas, device, box.width, box.height, pixelScale(2, 3))
  const { width, height } = canvas,
    sx = width / box.width,
    sy = height / box.height
  let headroom = line,
    footroom = line,
    pixels
  try {
    mask.width = width
    mask.height = height
    mask.lang = $lang(el) || ''
    const ctx = mask.getContext('2d')
    ctx.font =
      css.fontStyle +
      ' ' +
      css.fontWeight +
      ' ' +
      css.fontSize +
      ' ' +
      css.fontFamily
    ctx.direction = css.direction
    ctx.textAlign = 'left'
    rows.forEach(([from, to, left, right], row) => {
      const str = text.slice(from, to),
        m = ctx.measureText(str),
        baseline = (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2
      if (!m.width) return
      ctx.setTransform(
        (sx * (right - left)) / m.width,
        0,
        0,
        sy,
        left * sx,
        (row + 0.5) * line * sy
      )
      const origin = baseline || em * 0.35
      ctx.fillText(str, 0, origin)
      footroom = Math.min(
        footroom,
        line / 2 - origin - m.actualBoundingBoxDescent
      )
      headroom = Math.min(
        headroom,
        line / 2 + origin - m.actualBoundingBoxAscent
      )
    })
    pixels = ctx.getImageData(0, 0, width, height).data
  } finally {
    canvasRelease(mask)
  }
  if (!pixels.some((v) => v)) return
  params.set([
    em * sy,
    line * sy,
    Math.max(0, headroom * sy - 1.5),
    Math.max(0, footroom * sy - 1.5)
  ])
  canvas.style.height = box.height + 'px'
  distance(pixels, width, height)
  write(
    pixels,
    width,
    height,
    glyphs,
    line * sy,
    em * sy,
    sx,
    css.direction === 'rtl'
  )
  return pixels
}
