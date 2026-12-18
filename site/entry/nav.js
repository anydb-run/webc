import { BACK_LI } from '@webc.site/meta'
import { $clear, $toggle } from '../../ui/dom/_.js'
import { navBind, navEmit, onNav } from '../../ui/Nav/_.js'
import { navMenuHydrate } from '../../ui/NavMenu/_.js'
import helper_li from '../helper.js'
import { BACK_NONE, backIdOf } from '../proto.js'
import navLTpl from '../pug/navL.pug'

export default () => {
  const left = document.getElementById('NavL')
  let menu = document.getElementById('NavMenu'),
    menuUn = navMenuHydrate(menu),
    patch

  navBind(document.getElementById('Nav'), window, navEmit)
  onNav((hide) => $toggle(document.documentElement, 'NavHide', hide))

  return (ctx_li, flags) => {
    const back = BACK_LI[backIdOf(flags)] ?? [BACK_NONE, '', -1]
    if (patch) patch(back, null, ctx_li, helper_li)
    else {
      const [frag, , domPatch] = navLTpl(back, null, ctx_li, helper_li)
      $clear(left)
      left.append(frag)
      patch = domPatch
    }
    const next = document.getElementById('NavMenu')
    if (next === menu) return
    menuUn()
    menu = next
    menuUn = navMenuHydrate(menu)
  }
}
