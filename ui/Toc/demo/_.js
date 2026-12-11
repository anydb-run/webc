import './_.styl'
import { $add, $div, $new, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Scroll from '../../Scroll/_.js'
import { spyScan } from '../../scrollSpy/_.js'
import Toc from '../_.js'

// Interactive demo scrolling an article container with live Toc spy highlighting
export default (dom) => {
  const wrap = $div('TocDemo'),
    [article, sync, un_scroll] = Scroll(wrap, 'v', 'TocArticle'),
    scroll_view = wrap.children[0]?.children[0],
    aside = $div('TocRail'),
    sec_li = ['intro', 'layers', 'style'].map((id) => {
      const h_el = $new('h2'),
        p_el = $new('p')
      h_el.id = id
      $add(article, h_el, p_el)
      return [h_el, p_el]
    })

  const [setSource, setTitle, un_toc] = Toc(
      aside,
      '',
      spyScan(article),
      scroll_view,
      48
    ),
    un_i18n = $i18n((title, h1, b1, h2, b2, h3, b3) => {
      const pair_li = [
        [h1, b1],
        [h2, b2],
        [h3, b3]
      ]
      sec_li.forEach(([h_el, p_el], idx) => {
        $txt(h_el, pair_li[idx][0])
        $txt(p_el, pair_li[idx][1].repeat(3))
      })
      setTitle(title)
      setSource(spyScan(article))
      sync()
    })

  $add(wrap, aside)
  $add(dom, wrap)

  return $un([un_i18n, un_toc, un_scroll], () => $rm(dom, wrap))
}
