import { FILL, SHAPE, paramsMake } from '../wgpu/draft/letter.js'
import mesh from './js/mesh.js'
import render from './js/render.js'
import traceMake from './js/trace.js'

const SIZE = 312

export default (svg, ink) => ({
  cssSize: SIZE,
  poseMake: paramsMake,
  mesh: () => {
    const box = svg
        .match(/viewBox="([^"]+)"/)[1]
        .split(/\s+/)
        .map(Number),
      path = svg.match(/ d="([^"]+)"/)[1],
      [data, index_li] = mesh(path, box)
    return [data, index_li]
  },
  render: async (device, canvas, pose) => {
    const [resize, draw, stop, , contours, box] = await render(
        device,
        canvas,
        pose,
        svg
      ),
      host = canvas.parentElement,
      trace = traceMake(host, contours, box)
    host.style.height = SIZE / pose[SHAPE] + 'px'
    // The isolated benchmark has no site stylesheet.
    pose[FILL] = 0
    trace(pose)
    const base_css =
      'position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:' +
      ink +
      ';stroke-linejoin:round;stroke-linecap:round'
    host.children[host.children.length - 2].style.cssText = base_css
    host.lastElementChild.style.cssText = base_css + ';z-index:2'
    trace()
    canvas.style.cssText =
      'position:absolute;z-index:1;inset:-61% -6%;width:112%;height:222%'
    resize({ left: 0, width: 0 })
    return [
      (force) => {
        draw(force)
        trace(pose)
      },
      () => {
        trace()
        stop()
      }
    ]
  }
})
