import './base.js'
import '../../ui/Menu/_.js'
import { mdHydrate } from '../../ui/Md/_.js'
import { pjaxHook } from '../../ui/pjax/_.js'
import { timelineHydrate } from '../../ui/Timeline/_.js'
import { tocHydrate } from '../../ui/Toc/_.js'

pjaxHook('doc', (main) => {
  const un_li = [mdHydrate(main)],
    toc_el = main.querySelector('.Menu.Toc'),
    blog_side = main.querySelector('#BlogSide')

  if (toc_el) un_li.push(tocHydrate(toc_el))
  if (blog_side) un_li.push(timelineHydrate(blog_side, document.body))

  return () => {
    for (let i = un_li.length - 1; i >= 0; --i) un_li[i]()
  }
})
