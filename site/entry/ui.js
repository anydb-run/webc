import './doc.js'
import { COMP_LI, DEMO_MAP, PKG_NAME, PKG_VER } from '@webc.site/catalog'
import { $add, $span, $txt } from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'
import Code from '../../ui/Code/_.js'
import { pjaxHook } from '../../ui/pjax/_.js'
import Select from '../../ui/Select/_.js'
import Tab from '../../ui/Tab/_.js'
import { storeRead, storeWrite } from '../../ui/store/_.js'
import { sandboxMount } from '../lib/sandbox.js'

const HOST_LI = [
    'cdn.jsdmirror.com',
    'cdn.jsdelivr.net',
    'fastly.jsdelivr.net',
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
    saved_host = storeRead(KEY_CDN),
    saved_pm = storeRead(KEY_PM)

  let cur_host = HOST_LI.includes(saved_host) ? saved_host : HOST_LI[0],
    cur_pm = PM_LI.includes(saved_pm) ? saved_pm : PM_LI[0],
    err_text = '',
    setOnlineCode = null,
    setLocalCode = null,
    lbl_online = null,
    lbl_local = null

  const onlineCmd = () =>
      (comp.has_default ? 'import ' + comp_name : 'import * as ' + comp_name) +
      " from 'https://" +
      cur_host +
      '/npm/' +
      PKG_NAME +
      '@' +
      PKG_VER +
      '/' +
      comp_name +
      ".js'",
    localCmd = () => (PM_CMD[cur_pm] || PM_CMD.bun)(comp_name),
    [, un_tab] = Tab(
      use_box,
      [
        [
          'online',
          (btn) => {
            lbl_online = $span()
            $add(btn, lbl_online)
            const { unmount: un_sel } = Select(
              btn,
              HOST_LI,
              cur_host,
              (val) => {
                cur_host = val
                storeWrite(KEY_CDN, val)
                setOnlineCode?.(onlineCmd())
              }
            )
            return un_sel
          },
          (panel) => {
            const [setCode, un_code] = Code(panel, onlineCmd, 'js', true)
            setOnlineCode = setCode
            return un_code
          }
        ],
        [
          'local',
          (btn) => {
            lbl_local = $span()
            $add(btn, lbl_local)
            const { unmount: un_sel } = Select(btn, PM_LI, cur_pm, (val) => {
              cur_pm = val
              storeWrite(KEY_PM, val)
              setLocalCode?.(localCmd())
            })
            return un_sel
          },
          (panel) => {
            const [setCode, un_code] = Code(panel, localCmd, 'sh', true)
            setLocalCode = setCode
            return un_code
          }
        ]
      ],
      'online',
      null,
      KEY_TAB
    )

  un_li.push(un_tab)

  const un_i18n = $i18n((online, local, load_err) => {
    err_text = load_err
    if (lbl_online) $txt(lbl_online, online)
    if (lbl_local) $txt(lbl_local, local)
  })
  if (typeof un_i18n === 'function') un_li.push(un_i18n)

  if (demo_box && comp.has_demo && DEMO_MAP[comp_name]) {
    un_li.push(
      sandboxMount(demo_box, DEMO_MAP[comp_name], null, () => err_text)
    )
  }

  return () => {
    for (let i = un_li.length - 1; i >= 0; --i) un_li[i]()
  }
})
