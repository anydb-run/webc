import { $un } from '@webc.site/ui/dom/_.js'
import patchBind from '@webc.site/ui/dom/patch.js'
import { tagBind } from '@webc.site/ui/TagFilter/_.js'
import '@webc.site/ui/Timeline/_.js'
import tpl from '@webc.site/pug/blog.pug'
import docMount from './docMount.js'

const blogMount = (main, ...args) => {
  // Measure the timeline only after applying the current tag.
  const [filterSync, filterUn] = patchBind(
      main,
      '.Timeline .TagFilter',
      (host) => tagBind(host.closest('.Timeline'), host)
    ),
    [docSync, docUn, snapshot] = docMount(main, ...args),
    sync = (next) => {
      filterSync()
      docSync(next)
    }
  return [sync, $un([docUn, filterUn]), snapshot]
}

export default [tpl, blogMount]
