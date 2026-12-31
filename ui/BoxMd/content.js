import { $add, $attr, $div, $ins, $new, $txt, $un } from '../dom/_.js'
import Md from '../Md/_.js'
import { mdOptions } from '../markdown/_.js'
import Scroll from '../Scroll/_.js'

export default (card, path, text) => {
  const body = $div('BoxBody')
  $add(card, body)
  const [inner, sync, drop] = Scroll(body, 'v', 'Fit'),
    host = $div('BoxMdContent'),
    opt = mdOptions()
      .setHeadingIds(false)
      .setPrefix(path.slice(0, path.lastIndexOf('/') + 1))
  $add(inner, host)
  const [, unmount] = Md(host, text, undefined, opt, (heading) => {
    if (!heading) return
    const h = $new('h2', 'BoxTitle')
    $txt(h, heading)
    $ins(host, h, host.children[0])
    $attr(card, 'aria-label', heading)
  })
  sync()
  return $un([drop, unmount])
}
