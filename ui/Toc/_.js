import './_.styl'
import { $find, $get, $un } from '../dom/_.js'
import { anchorScroll, anchorTarget } from '../dom/anchor.js'
import Menu, { menuHydrate } from '../Menu/_.js'
import scrollSpy from '../scrollSpy/_.js'

const targetFromLink = (link) => {
  const href = $get(link, 'href')
  return href.startsWith('#') ? anchorTarget(href.slice(1)) : null
}

// Bind scroll-spy highlighting onto a pre-rendered SSG .Menu.Toc panel
export const tocHydrate = (root, scroll_view, offset) => {
  if (!root) return () => {}
  const target_li = $find(root, 'MenuItem').map(targetFromLink),
    [setActive, un_menu] = menuHydrate(root),
    un_spy = scrollSpy(target_li, setActive, scroll_view, offset)
  return $un([un_menu, un_spy])
}

export default (dom, scroll_view, offset) => {
  let un_spy
  const target_li = [],
    {
      init: initMenu,
      setActive,
      unmount: un_menu
    } = Menu(dom, (_, idx) => anchorScroll(target_li[idx]), 'Toc'),
    init = (title, src) => {
      un_spy?.()
      target_li.length = 0
      const item_li = src.map(([key, label, level = 2, el], idx) => {
        const id = key.replace(/^#/, '')
        target_li.push(el || anchorTarget(id))
        return [label, id ? '#' + id : '', idx === 0, level]
      })
      initMenu(title, item_li)
      un_spy = scrollSpy(target_li, setActive, scroll_view, offset)
    }

  return [init, $un([un_menu, () => un_spy?.()])]
}
