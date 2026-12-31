import { $un } from '@webc.site/ui/dom/_.js'
import patchBind from '@webc.site/ui/dom/patch.js'
import tpl from '@webc.site/pug/doc.pug'
import directory from '@webc.site/site/runtime/directory.js'
import docMount from './docMount.js'

const mount = (main, ...args) => {
  const [menuSync, menuUn] = patchBind(main, '.DocSide.Directory', directory),
    [docSync, docUn, snapshot] = docMount(main, ...args),
    sync = (next) => {
      menuSync()
      docSync(next)
    }
  return [sync, $un([docUn, menuUn]), snapshot]
}

export default [tpl, mount]
