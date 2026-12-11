import '../../ui/Menu/_.js'
import { $un } from '../../ui/dom/_.js'
import { mdHydrate } from '../../ui/Md/_.js'
import { tocHydrate } from '../../ui/Toc/_.js'
import { DOC_BODY, DOC_TOC } from '../proto.js'

// Mount markdown + TOC hydration for doc-like pages and return [sync, unmount]
export default (main_el, page_li) => {
  let prev_body = page_li?.[DOC_BODY],
    prev_toc = page_li?.[DOC_TOC],
    un_md = mdHydrate(main_el),
    un_toc = null

  const tocBind = () => {
      un_toc?.()
      const toc_el = main_el.querySelector('.Menu.Toc')
      un_toc = toc_el ? tocHydrate(toc_el) : null
    },
    sync = (next_page_li) => {
      const next_body = next_page_li?.[DOC_BODY],
        next_toc = next_page_li?.[DOC_TOC]

      if (next_body !== prev_body) {
        un_md?.()
        prev_body = next_body
        un_md = mdHydrate(main_el)
      }
      if (next_toc !== prev_toc) {
        prev_toc = next_toc
        tocBind()
      }
    },
    unmount = $un([() => un_md?.(), () => un_toc?.()])

  tocBind()

  return [sync, unmount]
}
