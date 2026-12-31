import { BACK_LI } from '@webc.site/meta'
import { $clear, $toggle } from '@webc.site/ui/dom/_.js'
import { navBind } from '@webc.site/ui/Nav/_.js'
import { navMenuHydrate } from '@webc.site/ui/NavMenu/_.js'
import navLTpl from '@webc.site/pug/navL.pug'
import default_helper_li from '../helper.js'
import { backIdOf } from '../proto.js'

// Opt-in header scroll-hide, back button, and responsive navigation menu hydration
export default (helper_li = default_helper_li) => {
  const left = document.getElementById('NavL')
  let menu = document.getElementById('NavMenu'),
    menuUn = menu && navMenuHydrate(menu),
    patch

  navBind(document.getElementById('Nav'), window, (hide) =>
    $toggle(document.documentElement, 'NavHide', hide)
  )

  return (ctx_li, flags) => {
    const back = BACK_LI[backIdOf(flags)]
    if (patch) patch(back, null, ctx_li, helper_li)
    else {
      const [frag, , domPatch] = navLTpl(back, null, ctx_li, helper_li)
      $clear(left)
      left.append(frag)
      patch = domPatch
    }
    const next = document.getElementById('NavMenu')
    if (next === menu) return
    menuUn?.()
    menu = next
    menuUn = next && navMenuHydrate(next)
  }
}
