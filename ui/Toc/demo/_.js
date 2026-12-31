import './_.styl'
import { $add, $div, $new, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Scroll, { scrollView } from '../../Scroll/_.js'
import { spyScan } from '../../scrollSpy/_.js'
import Toc from '../_.js'

// Interactive demo scrolling an article container with live Toc spy highlighting
export default (dom) => {
  const wrap = $div('TocDemo'),
    [article, sync, un_scroll] = Scroll(wrap, 'v', 'TocArticle'),
    scroll_view = scrollView(article),
    aside = $div('TocRail'),
    sec_li = ['intro', 'layers', 'style'].map((id) => {
      const h_el = $new('h2'),
        p_el = $new('p')
      h_el.id = id
      $add(article, h_el, p_el)
      return [h_el, p_el]
    })

  const [init, un_toc] = Toc(aside, scroll_view, 48),
    un_i18n = $i18n((title, h1, b1, h2, b2, h3, b3) => {
      const pair_li = [
        [h1, b1],
        [h2, b2],
        [h3, b3]
      ]
      sec_li.forEach(([h_el, p_el], idx) => {
        const [heading, body] = pair_li[idx]
        $txt(h_el, heading)
        $txt(p_el, body)
      })
      init(title, spyScan(article))
      sync()
    })

  $add(wrap, aside)
  $add(dom, wrap)

  return $unRoot(wrap, [un_i18n, un_toc, un_scroll])
}
