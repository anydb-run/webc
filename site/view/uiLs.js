import directory from '@webc.site/site/runtime/directory.js'
import { $toggle, $un } from '../../ui/dom/_.js'
import { headingFocus } from '../../ui/dom/anchor.js'
import { tocHydrate } from '../../ui/Toc/_.js'
import tpl from '../pug/uiLs.pug'

const jump = (link) => {
    const section = document.getElementById(link.hash.slice(1))
    // The header retracts on downward jumps and returns on upward jumps.
    $toggle(section, 'Down', section.getBoundingClientRect().top > 82)
    headingFocus(section.querySelector('h2'))
  },
  mount = (main) => {
    const menu = main.querySelector('#Categories'),
      [refresh, drop] = directory(menu, jump)
    let unmount
    const sync = () => {
      refresh()
      unmount?.()
      unmount = tocHydrate(menu)
    }
    sync()
    return [sync, $un([() => unmount(), drop])]
  }

export default [tpl, mount]
