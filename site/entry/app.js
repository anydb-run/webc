import '../../ui/Badge/_.js'
import '../../ui/Bg/_.js'
import '../../ui/Load/_.js'
import '../../ui/Btn/_.js'
import '../../ui/Card/_.js'
import '../../ui/DocGrid/_.js'
// Load the static hero before the lazy animation module.
import '../../ui/Hero/_.js'
import '../../ui/Stage3d/_.styl'
import '../../ui/Word3d/_.styl'
import '../../ui/Logo3d/_.styl'
import '../../ui/O/_.js'
import '../../ui/Back/_.js'
import { DEMO_MAP } from '@webc.site/catalog'
import { LANG_LI, LINK_LI } from '@webc.site/meta'
import { SIDE_UI_LS } from '@webc.site/site/proto.js'
import siteBoot from '@webc.site/site/runtime/boot.js'
import navMount from '@webc.site/site/runtime/nav.js'
import { mathEnsure } from '@webc.site/site/runtime/seo.js'
import { hrefOf } from '@webc.site/site/url.js'
import barStart from '../../ui/Bar/_.js'
import I18n from '../../ui/I18n/_.js'
import LinkMenu from '../../ui/LinkMenu/_.js'
import Search from '../../ui/Search/_.js'
import contextBind from '../.gen/context.js'
import viewLoad from '../.gen/viewLoad.js'
import helper_li from '../helper.js'

const nav_r = document.getElementById('NavR'),
  [go, sideLoad, langSwitch] = siteBoot(viewLoad, contextBind, {
    helper: helper_li,
    nav: navMount(helper_li),
    onStart: () => barStart(),
    onMath: mathEnsure,
    keep_scroll_li: ['ui']
  })

// The server already identified the demo. Fetch its module alongside the
// detail view. lazyMount owns rendering, errors and retries.
const demo = document.getElementById('DemoPage')?.dataset.comp
if (demo) void DEMO_MAP[demo]?.().catch(() => {})

const [initSearch] = Search(nav_r, document.body, ([, , href]) => go(href))
initSearch(async (lang, signal) =>
  ((await sideLoad(lang, SIDE_UI_LS, signal)) ?? []).map(([name, desc]) => [
    name,
    desc,
    hrefOf(lang, 'ui/' + name)
  ])
)

I18n(nav_r, LANG_LI, document.body, langSwitch)
LinkMenu(nav_r, LINK_LI)
