import { $un } from '../../ui/dom/_.js'
import { timelineHydrate } from '../../ui/Timeline/_.js'
import tpl from '../pug/blog.pug'
import docMount from './docMount.js'

// Compose doc hydration with stateful #BlogSide timeline hydration
const blogMount = (main_el, page_li) => {
  const [docSync, docUn] = docMount(main_el, page_li)
  let side, un_blog
  // Preserve the filter when a template patch reuses the timeline.
  const sync = (next) => {
    docSync(next)
    const el = main_el.querySelector('#BlogSide')
    if (el === side) return
    un_blog?.()
    side = el
    un_blog = side ? timelineHydrate(side) : null
  }
  sync(page_li)
  return [sync, $un([docUn, () => un_blog?.()])]
}

export default [tpl, blogMount]
