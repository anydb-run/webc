import './_.styl'
import { $add, $div, $new, $rm, $txt } from '@webc.site/web'
import Scroll from '../../Scroll/_.js'
import Toc from '../_.js'

// Interactive demo scrolling an article container with live Toc spy highlighting
export default (dom) => {
  const wrap = $div('TocDemo'),
    [article, un_scroll, sync] = Scroll(wrap, 'v', 'TocArticle'),
    scroll_view = wrap.children[0]?.children[0],
    aside = $div('TocRail'),
    sec_li = [
      [
        'intro',
        '架构设计原则',
        '纯函数组件体系与跨端原语隔离，实现极低运行开销。'
      ],
      [
        'layers',
        '四层复用模型',
        '原语层、工具层、基础样式与交互组件协同演化。'
      ],
      ['style', '液态玻璃材质', '采用内嵌高光与双线结晶边框替代厚重阴影。']
    ]

  sec_li.forEach(([id, title, body]) => {
    const h2 = $new('h2')
    h2.id = id
    $txt(h2, title)
    const p = $new('p')
    $txt(p, body.repeat(3))
    $add(article, h2, p)
  })

  const [, un_toc] = Toc(aside, '目录', article, scroll_view, 48)
  $add(wrap, aside)
  $add(dom, wrap)
  sync()

  return () => {
    un_toc()
    un_scroll()
    $rm(dom, wrap)
  }
}
