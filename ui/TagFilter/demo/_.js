import './_.styl'
import '../../_demo/_.js'
import { $add, $attr, $btn, $div, $rm, $span, $txt, $un } from '../../dom/_.js'
import tagFilter from '../_.js'

const OPT_LI = [
    ['', 'All', '3'],
    ['ssg', 'ssg', '2'],
    ['math', 'math', '1']
  ],
  POST_LI = [
    ['Post A', 'ssg'],
    ['Post B', 'ssg math'],
    ['Post C', '']
  ],
  // Build the SSR-shaped Select markup that tagFilter upgrades
  optNew = ([val, label, meta]) => {
    const opt = $btn('Opt'),
      txt = $span('OptTxt'),
      cnt = $span('OptMeta')
    $attr(opt, 'data-val', val)
    $txt(txt, label)
    $txt(cnt, meta)
    $add(opt, txt, cnt)
    return opt
  }

// Standalone demo: dropdown filters year-grouped cards by tag
export default (dom) => {
  const wrap = $div('DemoCol TagFilterDemo'),
    host = $div('TagFilter'),
    sel = $div('Select'),
    menu = $div('SelMenu'),
    year = $div('TlYear'),
    list = $div('TlList')

  OPT_LI.forEach((opt) => $add(menu, optNew(opt)))
  $add(sel, menu)
  $add(host, sel)
  POST_LI.forEach(([name, tag]) => {
    const card = $div('TlCard'),
      txt = $span('TlName')
    $attr(card, 'data-tag', tag)
    $txt(txt, name)
    $add(card, txt)
    $add(list, card)
  })
  $add(year, list)
  $add(wrap, host, year)
  $add(dom, wrap)

  return $un([tagFilter(wrap)], () => $rm(dom, wrap))
}
