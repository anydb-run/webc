import { $un } from '../../ui/dom/_.js'
import { timelineHydrate } from '../../ui/Timeline/_.js'
import tpl from '../pug/blog.pug'
import docMount from './docMount.js'

// Compose doc hydration with stateful #BlogSide timeline hydration
const blogMount = (main_el, page_li) => {
  const [docSync, docUn] = docMount(main_el, page_li)
  let cur_blog_el = main_el.querySelector('#BlogSide'),
    un_blog = null

  const blogBind = () => {
      un_blog?.()
      un_blog = cur_blog_el ? timelineHydrate(cur_blog_el) : null
    },
    // Fine-grained post-patch sync: preserve BlogSide filter state when DOM node is reused
    sync = (next_page_li) => {
      docSync(next_page_li)
      const next_blog_el = main_el.querySelector('#BlogSide')
      if (next_blog_el !== cur_blog_el) {
        cur_blog_el = next_blog_el
        blogBind()
      }
    },
    unmount = $un([docUn, () => un_blog?.()])

  blogBind()

  return [sync, unmount]
}

export default [tpl, blogMount]
