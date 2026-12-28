import './_.styl'
import '../DocRail/_.js'
import Scroll, { scrollView } from '../Scroll/_.js'
import {
  $add,
  $div,
  $ins,
  $join,
  $on,
  $one,
  $reveal,
  $rm,
  $txt,
  $un,
  $unRoot
} from '../dom/_.js'
import {
  anchorActive,
  anchorList,
  anchorMake,
  anchorPick
} from '../dom/anchor.js'

const C_LIST = 'MenuList',
  linkMake = ([label, href, active, level]) =>
    anchorMake(
      $join('MenuItem', level > 2 && 'L' + level),
      href,
      active,
      label
    ),
  menuBind = (root, list, onPick) => {
    let previous
    const [inner, sync, un_scroll] = Scroll(root, 'v', 'Fit'),
      setActive = (key) => {
        const active = anchorActive(list.children, key, previous)
        previous = key
        $reveal(scrollView(inner), active)
      },
      [render, un_link] = anchorList(
        list,
        linkMake,
        anchorPick(setActive, onPick)
      ),
      refresh = () => {
        sync()
        $reveal(scrollView(inner), $one(list, 'A'))
      },
      un_toggle = $on(root, 'toggle', (event) => {
        if (event.newState === 'open') refresh()
      }),
      init = (item_li) => {
        previous = undefined
        render(item_li)
        refresh()
      }
    $add(inner, list)
    return [setActive, $un([un_scroll, un_link, un_toggle]), init]
  }

// Upgrade the existing anchors in place.
export const menuHydrate = (root, onPick = null) => {
  const list = $one(root, C_LIST)
  if (!list) return [() => {}, () => {}]
  const [setActive, unmount] = menuBind(root, list, onPick)
  return [setActive, $un([unmount], () => $add(root, list))]
}

export default (dom, onPick = null, cls = '') => {
  const root = $div($join('Menu DocRail', cls)),
    list = $div(C_LIST),
    [setActive, un_menu, render] = menuBind(root, list, onPick)
  let head = null
  const init = (title, item_li) => {
    if (title) {
      if (!head) {
        head = $div('MenuHead')
        $ins(root, head, root.children[0])
      }
      $txt(head, title)
    } else if (head) {
      $rm(head)
      head = null
    }
    render(item_li)
  }
  $add(dom, root)
  return {
    root,
    init,
    setActive,
    unmount: $unRoot(root, [un_menu])
  }
}
