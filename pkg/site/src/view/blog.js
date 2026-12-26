import { $one, $un } from '@webc.site/ui/dom/_.js'
import { tagBind } from '@webc.site/ui/TagFilter/_.js'
import '@webc.site/ui/Timeline/_.js'
import tpl from '@webc.site/pug/blog.pug'
import docMount from './docMount.js'

const blogMount = (main, page) => {
  const [docSync, docUn] = docMount(main, page)
  let host, refresh, unmount
  const sync = (next) => {
    docSync(next)
    const filter = $one(main, 'TagFilter')
    if (filter !== host) {
      unmount?.()
      host = filter
      if (host) [refresh, unmount] = tagBind($one(main, 'Timeline'), host)
      else unmount = undefined
    }
    if (host) refresh()
  }
  sync(page)
  return [sync, $un([docUn, () => unmount?.()])]
}

export default [tpl, blogMount]
