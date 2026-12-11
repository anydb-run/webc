import './base.js'
import { $un } from '../../ui/dom/_.js'
import '../../ui/Menu/_.js'
import { mdHydrate } from '../../ui/Md/_.js'
import { pjaxHook } from '../../ui/pjax/_.js'
import { timelineHydrate } from '../../ui/Timeline/_.js'
import { tocHydrate } from '../../ui/Toc/_.js'

const DESKTOP_MIN_W = '(min-width: 861px)',
  // Wide screens show list + article side by side, so the blog index jumps to the newest post
  blogIdxSkip = (main) => {
    const first = main.querySelector('[data-blog-idx] .TlCard')
    if (!first || !globalThis.matchMedia?.(DESKTOP_MIN_W).matches) return false
    globalThis.location.replace(first.href)
    return true
  }

pjaxHook('doc', (main) => {
  if (blogIdxSkip(main)) return () => {}
  const un_li = [mdHydrate(main)],
    toc_el = main.querySelector('.Menu.Toc'),
    blog_side = main.querySelector('#BlogSide')

  if (toc_el) un_li.push(tocHydrate(toc_el))
  if (blog_side) un_li.push(timelineHydrate(blog_side))

  return $un(un_li)
})
