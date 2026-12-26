import './_.styl'
import '../../_demo/_.js'
import '../../Timeline/_.js'
import { $i18n } from '../../$i18n/_.js'
import { $add, $attr, $div, $span, $txt, $unRoot } from '../../dom/_.js'
import Select from '../../Select/_.js'
import { tagApply } from '../_.js'

const OPT_LI = [
    ['', '3'],
    ['ssg', '2'],
    ['math', '1']
  ],
  POST_LI = [
    ['post_a', 'ssg'],
    ['post_b', 'ssg math'],
    ['post_c', '']
  ]

// Standalone demo: dropdown filters year-grouped cards by tag
export default (dom) => {
  const wrap = $div('DemoCol TagFilterDemo Timeline'),
    host = $div('TagFilter'),
    year = $div('TlYear'),
    list = $div('TlList'),
    title_li = []

  POST_LI.forEach(([key, tag]) => {
    const card = $div('TlCard'),
      title = $span('TlName')
    $attr(card, 'data-tag', tag)
    title_li.push([title, key])
    $add(card, title)
    $add(list, card)
  })
  $add(year, list)
  $add(wrap, host, year)
  $add(dom, wrap)

  const { init, unmount } = Select(host, tagApply.bind(null, wrap)),
    un_i18n = $i18n(
      (all_label, ssg_label, math_label, post_a, post_b, post_c) => {
        const label_li = [all_label, ssg_label, math_label],
          title_map = { post_a, post_b, post_c }
        title_li.forEach(([el, key]) => $txt(el, title_map[key]))
        init(OPT_LI.map(([val, meta], i) => [val, label_li[i], meta]))
      }
    )

  return $unRoot(wrap, [unmount, un_i18n])
}
