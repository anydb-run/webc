import './_.styl'
import '../Btn/_.js'
import { dropBind } from '../DropMenu/_.js'
import {
  $a,
  $add,
  $attr,
  $blank,
  $join,
  $label,
  $span,
  $unRoot
} from '../dom/_.js'

const NAME = { github: 'GitHub', atomgit: 'AtomGit' },
  noop = () => {},
  linkMake = (cls, [key, href]) => {
    const link = $a($join(cls, key))
    $attr(link, 'href', href)
    $blank(link)
    $add(link, $span('Ico'))
    return link
  }

export default (dom, link_li) => {
  if (!link_li.length) return [noop, noop]

  const name_li = link_li.map(([key]) =>
    Object.hasOwn(NAME, key) ? NAME[key] : key
  )
  if (link_li.length === 1) {
    const link = linkMake('BtnC LinkMenu', link_li[0]),
      init = (_name, [label] = name_li) => $label(link, label)
    init()
    $add(dom, link)
    return [init, $unRoot(link)]
  }

  const [labels, unmount] = dropBind(
      dom,
      link_li.map(linkMake.bind(null, 'DropItem')),
      'BtnC Pill LinkMenuBtn',
      'LinkMenu'
    ),
    init = (name, label_li = name_li) => labels(name, label_li)
  init(name_li.join(' / '))
  return [init, unmount]
}
