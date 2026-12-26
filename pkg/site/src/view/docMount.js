import { $un } from '@webc.site/ui/dom/_.js'
import { tocHydrate } from '@webc.site/ui/Toc/_.js'
import { DOC_BODY, DOC_TOC } from '../proto.js'
import articleMount from './article.js'

export default (main, page_li) => {
  const [articleSync, articleUn] = articleMount(DOC_BODY, main, page_li),
    tocBind = () => tocHydrate(main.querySelector('.Menu.Toc'))

  let toc = page_li[DOC_TOC],
    body = page_li[DOC_BODY],
    tocUn = tocBind()

  const sync = (next_li) => {
    // Replaced headings invalidate scroll targets even when TOC labels match.
    if (body === next_li[DOC_BODY] && toc === next_li[DOC_TOC]) return
    body = next_li[DOC_BODY]
    toc = next_li[DOC_TOC]
    tocUn()
    articleSync(next_li)
    tocUn = tocBind()
  }

  return [sync, $un([articleUn, () => tocUn()])]
}
