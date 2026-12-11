import '../../ui/Menu/_.js'
import { $un } from '../../ui/dom/_.js'
import { mdHydrate } from '../../ui/Md/_.js'
import { timelineHydrate } from '../../ui/Timeline/_.js'
import { tocHydrate } from '../../ui/Toc/_.js'
import { DOC_BODY, DOC_TOC } from '../proto.js'
import tpl from '../pug/doc.pug'

const mount = (main_el, page_li) => {
  let prev_body = page_li?.[DOC_BODY],
    prev_toc = page_li?.[DOC_TOC],
    cur_blog_el = main_el.querySelector('#BlogSide'),
    un_md = mdHydrate(main_el),
    un_toc = null,
    un_blog = null

  const bindToc = () => {
      un_toc?.()
      const toc_el = main_el.querySelector('.Menu.Toc')
      un_toc = toc_el ? tocHydrate(toc_el) : null
    },
    bindBlog = () => {
      un_blog?.()
      un_blog = cur_blog_el ? timelineHydrate(cur_blog_el) : null
    }

  bindToc()
  bindBlog()

  // Fine-grained post-patch sync: preserve BlogSide state when DOM node is reused
  const sync = (next_page_li) => {
      const next_body = next_page_li?.[DOC_BODY],
        next_toc = next_page_li?.[DOC_TOC],
        next_blog_el = main_el.querySelector('#BlogSide')

      if (next_body !== prev_body) {
        un_md?.()
        prev_body = next_body
        un_md = mdHydrate(main_el)
      }
      if (next_toc !== prev_toc) {
        prev_toc = next_toc
        bindToc()
      }
      if (next_blog_el !== cur_blog_el) {
        cur_blog_el = next_blog_el
        bindBlog()
      }
    },
    unmount = $un([() => un_md?.(), () => un_toc?.(), () => un_blog?.()])

  return [sync, unmount]
}

export default [tpl, mount]
