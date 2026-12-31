import FullBox from '@webc.site/ui/Box/full.js'
import {
  $add,
  $attr,
  $div,
  $get,
  $iconBtn,
  $ins,
  $label,
  $on,
  $one,
  $reveal,
  $un
} from '@webc.site/ui/dom/_.js'
import resizeBind from '@webc.site/ui/dom/resize.js'
import { NAV_MENU, setNavRight } from './navRight.js'

// Desktop and mobile share the same links, selection and scroll viewport.
export default (menu, onPick) => {
  let dismiss
  const list = $one(menu, 'MenuList'),
    trigger = $iconBtn('BtnC DirectoryBtn'),
    close = () => dismiss?.(),
    sync = () => {
      close()
      $label(trigger, $get(list, 'aria-label'))
    },
    render = (card) => {
      const body = $div('BoxBody'),
        scroll = $one(menu, 'Scroll'),
        exit = $one(card.parentNode, 'X'),
        nav = document.getElementById('Nav'),
        content = menu.nextElementSibling
      $attr(card, 'aria-label', $get(list, 'aria-label'))
      $add(card, body)
      $add(body, scroll)
      nav.inert = content.inert = true
      $ins(card.parentNode, exit, card)
      exit.focus({ preventScroll: true })
      return () => {
        $add(menu, scroll)
        nav.inert = content.inert = false
        dismiss = undefined
        trigger.focus({ preventScroll: true })
      }
    },
    open = () => {
      if (!dismiss) dismiss = FullBox(render, menu)
    }
  $attr(trigger, 'aria-haspopup', 'dialog')
  return [
    sync,
    $un([
      setNavRight(NAV_MENU, trigger),
      $on(trigger, 'tap', open),
      $on(window.matchMedia('(max-width: 760px)'), 'change', close),
      // The scrollbar can rewrap links after a hidden list becomes visible.
      resizeBind(() => {
        if (!list.offsetWidth) return
        $reveal(
          $one(menu, 'View'),
          $one(list, 'A'),
          dismiss ? 'center' : undefined
        )
      }, list),
      $on(list, 'tap', (event) => {
        const link = event.target.closest('a')
        if (!dismiss || !link) return
        close()
        onPick?.(link)
      }),
      close
    ])
  ]
}
