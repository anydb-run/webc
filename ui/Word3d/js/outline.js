// The bundled SVG is the single source for the face, extrusion and palette.
const SVG = 'image/svg+xml',
  attr = (el, key) => el.getAttribute(key),
  rgb = (value) => {
    const n = parseInt(value.slice(1), 16)
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1]
  }

export default (source) => {
  if (!source) throw Error('Missing wordmark SVG')
  const svg = new DOMParser().parseFromString(source, SVG).documentElement,
    box = attr(svg, 'viewBox').split(/\s+/).map(Number),
    back = svg.querySelector('use'),
    depth = +attr(back, 'y'),
    color_li = Array.from(svg.querySelectorAll('stop'), (stop) =>
      rgb(attr(stop, 'stop-color'))
    )
  if (
    box.length !== 4 ||
    !(box[2] > 0 && box[3] > depth && depth > 0) ||
    color_li.length !== 3
  )
    throw Error('Invalid wordmark SVG')
  color_li.push(rgb(attr(back, 'fill')))
  return [attr(svg.querySelector('path'), 'd'), box, depth, color_li.flat()]
}
