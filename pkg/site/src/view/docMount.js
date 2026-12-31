import { $un } from '@webc.site/ui/dom/_.js'
import patchBind from '@webc.site/ui/dom/patch.js'
import railScroll from '@webc.site/ui/Scroll/rail.js'
import { tocHydrate } from '@webc.site/ui/Toc/_.js'
import { DOC_BODY, DOC_TOC } from '../proto.js'
import articleMount from './article.js'

const RAIL = '.DocGrid > :is(.DocSide, .Timeline)'

export default (main, page_li, _side, _ctx, _go, top = 0) => {
  let toc = page_li[DOC_TOC]
  const [articleSync, articleUn] = articleMount(DOC_BODY, main, page_li),
    [railSync, railUn] = patchBind(
      main,
      RAIL + ' :is(.MenuList, .TlTrack)',
      (list) => {
        const rail = railScroll(list.parentNode, list, top)
        top = 0
        return rail
      }
    ),
    snapshot = () => main.querySelector(RAIL + ' > .Scroll > .View')?.scrollTop,
    tocBind = () => tocHydrate(main.querySelector('.Menu.Toc'))
  let tocUn = tocBind()

  const sync = (next_li) => {
    railSync()
    // Replaced headings invalidate scroll targets even when TOC labels match.
    if (!articleSync(next_li) && toc === next_li[DOC_TOC]) return
    toc = next_li[DOC_TOC]
    tocUn()
    tocUn = tocBind()
  }
  return [sync, $un([articleUn, railUn, () => tocUn()]), snapshot]
}
