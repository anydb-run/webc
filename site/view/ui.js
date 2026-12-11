import { COMP_LI, DEMO_MAP, PKG_NAME, PKG_VER } from '@webc.site/catalog'
import { $i18n } from '@webc.site/i18n'
import CmdTab from '../../ui/CmdTab/_.js'
import { $un, $unClear, $unPush } from '../../ui/dom/_.js'
import lazyMount from '../../ui/lazyMount/_.js'
import { mdHydrate } from '../../ui/Md/_.js'
import {
  CK_STYLE,
  COMP_DEF,
  COMP_DEMO,
  COMP_EXPORT,
  COMP_KIND,
  COMP_NAME,
  UI_BODY,
  UI_COMP
} from '../proto.js'
import tpl from '../pug/ui.pug'

const HOST_LI = [
    'cdn.jsdmirror.com',
    'fastly.jsdelivr.net',
    'cdn.jsdelivr.net',
    'gcore.jsdelivr.net'
  ],
  PM_LI = ['bun', 'npx', 'deno'],
  HOST_OPT_LI = HOST_LI.map((host) => [host, host]),
  PM_OPT_LI = PM_LI.map((pm) => [pm, pm]),
  PM_CMD_LI = [
    (name) => 'bun x @webc.site/cli add ' + name,
    (name) => 'npx @webc.site/cli add ' + name,
    (name) => 'deno run -A npm:@webc.site/cli add ' + name
  ],
  KEY_TAB = 'webc_use_tab',
  KEY_CDN = 'webc_cdn',
  KEY_PM = 'webc_pm',
  mount = (main_el, page_li) => {
    const comp_un_li = []
    let prev_comp = '',
      prev_body = page_li?.[UI_BODY],
      un_md = mdHydrate(main_el)

    const compBind = (comp_name) => {
        $unClear(comp_un_li)
        prev_comp = comp_name
        const comp = COMP_LI.find((c) => c[COMP_NAME] === comp_name),
          use_box = main_el.querySelector('#InstallMount'),
          demo_box = main_el.querySelector('#DemoMount')
        if (!comp || !use_box) return

        const onlineCmd = (host) => {
            const url =
              "'https://" +
              host +
              '/npm/' +
              PKG_NAME +
              '@' +
              PKG_VER +
              '/' +
              comp_name +
              ".js'"
            if (comp[COMP_KIND] === CK_STYLE || !comp[COMP_EXPORT]) {
              return 'import ' + url
            }
            return (
              (comp[COMP_DEF]
                ? 'import ' + comp_name
                : 'import * as ' + comp_name) +
              ' from ' +
              url
            )
          },
          localCmd = (pm) => {
            const idx = PM_LI.indexOf(pm)
            return PM_CMD_LI[idx >= 0 ? idx : 0](comp_name)
          }

        let err_text = ''

        const [setLabels, , un_cmd] = CmdTab(
            use_box,
            [
              ['online', '', HOST_OPT_LI, onlineCmd, 'js', KEY_CDN],
              ['local', '', PM_OPT_LI, localCmd, 'sh', KEY_PM]
            ],
            'online',
            KEY_TAB
          ),
          un_i18n = $i18n((online, local, load_err) => {
            err_text = load_err
            setLabels([online, local])
          })

        comp_un_li.push(un_cmd)
        $unPush(comp_un_li, un_i18n)

        if (demo_box && comp[COMP_DEMO] && DEMO_MAP[comp_name]) {
          comp_un_li.push(
            lazyMount(demo_box, DEMO_MAP[comp_name], null, () => err_text)
          )
        }
      },
      init_comp =
        page_li?.[UI_COMP] ||
        main_el.querySelector('#DemoPage')?.dataset?.comp ||
        '',
      sync = (next_page_li) => {
        const next_comp = next_page_li?.[UI_COMP] || '',
          next_body = next_page_li?.[UI_BODY]
        if (next_comp !== prev_comp) compBind(next_comp)
        if (next_body !== prev_body) {
          un_md?.()
          prev_body = next_body
          un_md = mdHydrate(main_el)
        }
      },
      unmount = $un([() => un_md?.(), () => $unClear(comp_un_li)])

    compBind(init_comp)
    return [sync, unmount]
  }

export default [tpl, mount]
