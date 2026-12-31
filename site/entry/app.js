import '../../ui/Badge/_.js'
import '../../ui/Bg/_.js'
import '../../ui/Load/_.js'
import '../../ui/Load/skeleton.js'
import '../../ui/Btn/_.js'
import '../../ui/Card/_.js'
import '../../ui/DocGrid/_.js'
import '../../ui/H1/_.js'
import '../../ui/O/_.js'
import '../../ui/Back/_.js'
import { DEMO_MAP } from '@webc.site/catalog'
import { LANG_LI, LINK_LI } from '@webc.site/meta'
import { SIDE_UI_LS } from '@webc.site/site/proto.js'
import siteBoot from '@webc.site/site/runtime/boot.js'
import navMount from '@webc.site/site/runtime/nav.js'
import { NAV_MENU } from '@webc.site/site/runtime/navRight.js'
import { hrefOf } from '@webc.site/site/url.js'
import barStart from '../../ui/Bar/_.js'
import I18n from '../../ui/I18n/_.js'
import LinkMenu from '../../ui/LinkMenu/_.js'
import Search from '../../ui/Search/_.js'
import contextBind from '../.gen/context.js'
import viewLoad from '../.gen/viewLoad.js'
import helper_li from '../helper.js'

const [go, sideLoad, langSwitch] = siteBoot(viewLoad, contextBind, {
  helper: helper_li,
  nav: navMount(helper_li),
  onStart: () => barStart(),
  keep_scroll_li: ['ui']
})

// The server already identified the demo. Fetch its module alongside the
// detail view. The demo host owns rendering, errors and retries.
const demo = document.getElementById('DemoPage')?.dataset.comp
if (demo) void DEMO_MAP[demo]?.().catch(() => {})

const [initSearch] = Search(NAV_MENU, document.body, ([, , href]) => go(href))
initSearch(async (lang, signal) =>
  ((await sideLoad(lang, SIDE_UI_LS, signal)) ?? []).map(([name, desc]) => [
    name,
    desc,
    hrefOf(lang, 'ui/' + name)
  ])
)

I18n(NAV_MENU, LANG_LI, document.body, langSwitch)
LinkMenu(NAV_MENU, LINK_LI)
