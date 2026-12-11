import './doc.js'
import { $un } from '../../ui/dom/_.js'
import { COMP_LI, DEMO_MAP, PKG_NAME, PKG_VER } from '@webc.site/catalog'
import { $i18n } from '@webc.site/i18n'
import CmdTab from '../../ui/CmdTab/_.js'
import lazyMount from '../../ui/lazyMount/_.js'
import { pjaxHook } from '../../ui/pjax/_.js'

const HOST_LI = [
    'cdn.jsdmirror.com',
    'fastly.jsdelivr.net',
    'cdn.jsdelivr.net',
    'gcore.jsdelivr.net'
  ],
  PM_LI = ['bun', 'npx', 'deno'],
  PM_CMD = {
    bun: (name) => 'bun x @webc.site/cli add ' + name,
    npx: (name) => 'npx @webc.site/cli add ' + name,
    deno: (name) => 'deno run -A npm:@webc.site/cli add ' + name
  },
  KEY_TAB = 'webc_use_tab',
  KEY_CDN = 'webc_cdn',
  KEY_PM = 'webc_pm'

pjaxHook('ui', (main) => {
  const page_el = main.querySelector('#DemoPage'),
    comp_name = page_el?.dataset?.comp || '',
    comp = COMP_LI.find((c) => c.name === comp_name),
    use_box = main.querySelector('#InstallMount'),
    demo_box = main.querySelector('#DemoMount')

  if (!comp || !use_box) return undefined

  const un_li = [],
    onlineCmd = (host) => {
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
      if (comp.kind === 'style' || comp.has_export === false) {
        return 'import ' + url
      }
      return (
        (comp.has_default
          ? 'import ' + comp_name
          : 'import * as ' + comp_name) +
        ' from ' +
        url
      )
    },
    localCmd = (pm) => (PM_CMD[pm] || PM_CMD.bun)(comp_name)

  let err_text = ''

  const [setLabels, , un_cmd] = CmdTab(
    use_box,
    [
      ['online', '', HOST_LI, onlineCmd, 'js', KEY_CDN],
      ['local', '', PM_LI, localCmd, 'sh', KEY_PM]
    ],
    'online',
    KEY_TAB
  )
  un_li.push(un_cmd)

  const un_i18n = $i18n((online, local, load_err) => {
    err_text = load_err
    setLabels([online, local])
  })
  if (typeof un_i18n === 'function') un_li.push(un_i18n)

  if (demo_box && comp.has_demo && DEMO_MAP[comp_name]) {
    un_li.push(lazyMount(demo_box, DEMO_MAP[comp_name], null, () => err_text))
  }

  return $un(un_li)
})
