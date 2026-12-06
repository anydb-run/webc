import {
  COMP_LI,
  DEMO_MAP,
  FROM_LANG,
  PKG_NAME,
  PKG_VER
} from '@webc.site/catalog'
import { $add, $btn, $div, $on, $rm, $span, $txt } from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'
import Back from '../../ui/Back/_.js'
import Code from '../../ui/Code/_.js'
import H1 from '../../ui/H1/_.js'
import Md, { mdSplit } from '../../ui/Md/_.js'
import O from '../../ui/O/_.js'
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
  KEY_PM = 'webc_pm',
  docFetch = async (name, lang) => {
    const base = '/doc/' + encodeURIComponent(name) + '/'
    try {
      let res = await fetch(base + encodeURIComponent(lang) + '.md')
      if (!res.ok || res.headers.get('content-type')?.includes('html')) {
        res = await fetch(base + encodeURIComponent(FROM_LANG) + '.md')
      }
      if (!res.ok || res.headers.get('content-type')?.includes('html')) {
        return null
      }
      return await res.text()
    } catch {
      return null
    }
  }

// Mount seamless component detail page with two-column install, sandbox demo, and docs
export default (host, name, go, onReady) => {
  const comp = COMP_LI.find((c) => c.name === name)
  if (!comp) {
    const box = $div('NotFound'),
      [, setNotFound, un_h1] = H1(box, name, ''),
      un_back = Back(box, '/', () => go?.('/')),
      un_empty = $i18n((empty) => {
        setNotFound(empty)
      })
    $add(host, box)
    onReady?.()
    return () => {
      un_empty()
      un_back()
      un_h1()
    }
  }

  const has_demo = Boolean(comp.has_demo && DEMO_MAP[name]),
    page = $div('DemoPage'),
    [, setBrief, un_h1] = H1(page, name, ''),
    cols = $div('DemoMain'),
    col_l = $div('ColL'),
    col_r = $div('ColR'),
    use_box = $div('UseSec'),
    doc_sec = $div('DocSec'),
    un_li = [un_h1]

  $add(cols, col_l, col_r)
  $add(page, cols)
  $add(host, page)

  const saved_host = storeRead(KEY_CDN),
    saved_pm = storeRead(KEY_PM)
  let cur_host = HOST_LI.includes(saved_host) ? saved_host : HOST_LI[0],
    cur_pm = PM_LI.includes(saved_pm) ? saved_pm : PM_LI[0],
    err_text = '',
    setOnlineCode = null,
    setLocalCode = null,
    lbl_online = null,
    lbl_local = null

  const onlineCmd = () =>
      (comp.has_default ? 'import ' + name : 'import * as ' + name) +
      " from 'https://" +
      cur_host +
      '/npm/' +
      PKG_NAME +
      '@' +
      PKG_VER +
      '/' +
      name +
      ".js'",
    localCmd = () => (PM_CMD[cur_pm] || PM_CMD.bun)(name),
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
    ),
    [setDocTitle, un_doc_o] = O(doc_sec, ''),
    [setMd, un_md] = Md(doc_sec, '')

  $add(col_l, use_box)
  $add(col_r, doc_sec)
  un_li.push(un_tab, un_doc_o, un_md)

  let setDemoTitle = null
  if (has_demo) {
    const demo_sec = $div('DemoSec'),
      sandbox = $div('Sandbox'),
      [setTitle, un_demo_o] = O(demo_sec, '')
    setDemoTitle = setTitle
    $add(demo_sec, sandbox)
    $add(col_l, demo_sec)
    un_li.push(
      un_demo_o,
      sandboxMount(sandbox, DEMO_MAP[name], onReady, () => err_text)
    )
  }

  let active = true,
    seq = 0,
    cur_lang = FROM_LANG,
    doc_err_el = null,
    un_doc_err = null

  const clearDocErr = () => {
      un_doc_err?.()
      un_doc_err = null
      if (doc_err_el) {
        $rm(doc_sec, doc_err_el)
        doc_err_el = null
      }
    },
    loadDoc = async (code) => {
      cur_lang = code
      clearDocErr()
      const my_seq = ++seq,
        md = await docFetch(name, code)
      if (!active || my_seq !== seq) return
      if (md === null) {
        setBrief('')
        setMd('')
        doc_err_el = $btn('Btn LoadErr')
        $txt(doc_err_el, err_text || 'Failed to load, tap to retry')
        $add(doc_sec, doc_err_el)
        un_doc_err = $on(doc_err_el, 'tap', () => loadDoc(cur_lang))
        onReady?.()
        return
      }
      const [brief] = mdSplit(md)
      setBrief(brief)
      setMd(md)
      onReady?.()
    }

  un_li.push(
    clearDocErr,
    $i18n((demo, doc, online, local, load_err) => {
      err_text = load_err
      if (lbl_online) $txt(lbl_online, online)
      if (lbl_local) $txt(lbl_local, local)
      if (doc_err_el) $txt(doc_err_el, load_err)
      setDemoTitle?.(demo)
      setDocTitle(doc)
    }),
    onLang((code) => loadDoc(code))
  )

  onReady?.()

  return () => {
    active = false
    un_li.forEach((un) => un())
  }
}
