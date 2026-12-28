import { $attr, $on, $toggle, $un } from '../../ui/dom/_.js'
import { tocHydrate } from '../../ui/Toc/_.js'
import tpl from '../pug/uiLs.pug'

const bind = (main) => {
    const menu = main.querySelector('#Categories'),
      trigger = main.querySelector('.IndexToggle'),
      mobile = window.matchMedia('(max-width: 760px)'),
      close = () => {
        if (menu.matches(':popover-open')) menu.hidePopover()
      },
      layout = () => {
        close()
        $attr(menu, 'popover', mobile.matches ? 'auto' : null)
      },
      place = (event) => {
        if (event.newState !== 'open') return
        const top = trigger.getBoundingClientRect().bottom + 8
        menu.style.setProperty('--menu-top', top + 'px')
      }

    layout()
    return $un([
      tocHydrate(menu),
      $on(mobile, 'change', layout),
      $on(menu, 'beforetoggle', place),
      $on(menu, 'tap', (event) => {
        const link = event.target.closest('a')
        if (!link || !mobile.matches) return
        const section = document.getElementById(link.hash.slice(1))
        // The site navigation hides on downward jumps and returns on upward jumps.
        $toggle(section, 'Down', section.getBoundingClientRect().top > 82)
        close()
      }),
      $on(window, 'scroll', close),
      $on(window, 'resize', close),
      close
    ])
  },
  mount = (main) => {
    let unmount = bind(main)
    const sync = () => {
      unmount()
      unmount = bind(main)
    }
    return [sync, () => unmount()]
  }

export default [tpl, mount]
