import {
  COMP_LI,
  DEMO_MAP,
  FROM_LANG,
  PKG_NAME,
  PKG_VER
} from '@webc.site/catalog'
import {
  $a,
  $add,
  $attr,
  $b,
  $cls,
  $div,
  $new,
  $on,
  $txt
} from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'
import Copy from '../../ui/Copy/_.js'
import Tab from '../../ui/Tab/_.js'
import { mdRender, mdSplit } from '../lib/md.js'
import { sandboxMount } from '../lib/sandbox.js'

const PM_MAP = {
    url: (name) =>
      'import ' +
      name +
      " from 'https://cdn.jsdmirror.com/npm/" +
      PKG_NAME +
      '@' +
      PKG_VER +
      '/' +
      name +
      ".js'",
    bun: (name) => 'bun x @webc.site/cli add ' + name,
    npx: (name) => 'npx @webc.site/cli add ' + name,
    deno: (name) => 'deno run -A npm:@webc.site/cli add ' + name
  },
  PM_LI = ['url', 'bun', 'npx', 'deno'],
  docFetch = async (name, lang) => {
    const base = '/doc/' + encodeURIComponent(name) + '/'
    let res = await fetch(base + encodeURIComponent(lang) + '.md')
    if (!res.ok || res.headers.get('content-type')?.includes('html')) {
      res = await fetch(base + encodeURIComponent(FROM_LANG) + '.md')
    }
    if (!res.ok || res.headers.get('content-type')?.includes('html')) return ''
    return res.text()
  }

// Mount component detail page with install snippet, live demo sandbox, and docs
export default (host, name, _go, onReady) => {
  const comp = COMP_LI.find((c) => c.name === name)
  if (!comp) {
    const box = $div('NotFound'),
      msg = $div('NotFoundMsg'),
      back = $a('BackBtn')
    $attr(back, 'href', '/')
    $add(box, msg, back)
    $add(host, box)
    const un_empty = $i18n((empty, back_home) => {
      $txt(msg, empty + ': ' + name)
      $txt(back, back_home)
    })
    onReady?.()
    return () => un_empty()
  }

  const page = $div('DemoPage'),
    head = $div('DemoHead'),
    back = $a('BackLink'),
    h1 = $new('h1', 'DemoTitle'),
    brief_el = $div('DemoBrief'),
    cols = $div('DemoMain'),
    col_l = $div('ColL'),
    col_r = $div('ColR'),
    p_install = $div('Panel'),
    h_install = $div('PanelTitle'),
    pm_slot = $div('InstallTab'),
    cmd_row = $div('CmdRow'),
    cmd_code = $new('code', 'CmdText'),
    copy_slot = $div('CmdCopy'),
    p_demo = $div('Panel'),
    demo_bar = $div('PanelHead'),
    h_demo = $div('PanelTitle'),
    vp_bar = $div('SegBar'),
    btn_desk = $b('SegBtn Main'),
    btn_mob = $b('SegBtn'),
    frame = $div('SandboxFrame'),
    sandbox = $div('Sandbox'),
    p_doc = $div('Panel'),
    h_doc = $div('PanelTitle'),
    doc_body = $div('DocBody')

  $attr(back, 'href', '/')
  $txt(h1, name)
  $add(head, back, h1, brief_el)

  const saved_pm =
    typeof globalThis.localStorage !== 'undefined'
      ? globalThis.localStorage.getItem('webc_pm')
      : ''
  let cur_pm = saved_pm && PM_MAP[saved_pm] ? saved_pm : PM_LI[0]

  const curCmd = () => PM_MAP[cur_pm](name),
    un_li = []

  const [, un_tab] = Tab(
    pm_slot,
    PM_LI.map((pm) => [pm, pm]),
    cur_pm,
    (pm) => {
      cur_pm = pm
      $txt(cmd_code, curCmd())
    },
    'webc_pm'
  )
  $txt(cmd_code, curCmd())

  un_li.push(un_tab, Copy(copy_slot, curCmd))
  $add(cmd_row, cmd_code, copy_slot)
  $add(p_install, h_install, pm_slot, cmd_row)

  $add(vp_bar, btn_desk, btn_mob)
  $add(demo_bar, h_demo, vp_bar)
  $add(frame, sandbox)
  $add(p_demo, demo_bar, frame)

  $add(p_doc, h_doc, doc_body)
  $add(col_l, p_install, p_demo)
  $add(col_r, p_doc)
  $add(cols, col_l, col_r)
  $add(page, head, cols)
  $add(host, page)

  un_li.push(
    $on(btn_desk, 'tap', () => {
      $cls(frame, 'SandboxFrame')
      $cls(btn_desk, 'SegBtn Main')
      $cls(btn_mob, 'SegBtn')
    }),
    $on(btn_mob, 'tap', () => {
      $cls(frame, 'SandboxFrame Mobile')
      $cls(btn_desk, 'SegBtn')
      $cls(btn_mob, 'SegBtn Main')
    })
  )

  const loader = DEMO_MAP[name]
  if (loader) un_li.push(sandboxMount(sandbox, loader))

  let active = true,
    seq = 0,
    un_md = null

  un_li.push(
    $i18n((all, install, demo, doc, desktop, mobile) => {
      $txt(back, '<- ' + all)
      $txt(h_install, install)
      $txt(h_demo, demo)
      $txt(h_doc, doc)
      $txt(btn_desk, desktop)
      $txt(btn_mob, mobile)
    }),
    onLang(async (code) => {
      const my_seq = ++seq,
        md = await docFetch(name, code)
      if (!active || my_seq !== seq) return
      const [brief] = mdSplit(md)
      $txt(brief_el, brief)
      un_md?.()
      un_md = mdRender(doc_body, md, Copy)
      onReady?.()
    })
  )

  onReady?.()

  return () => {
    active = false
    un_md?.()
    un_li.forEach((un) => un())
  }
}
