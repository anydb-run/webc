import { $un } from '../../ui/dom/_.js'
import { UI_BODY, UI_COMP } from '@webc.site/site/proto.js'
import articleMount from '@webc.site/site/view/article.js'
import tpl from '../pug/ui.pug'
import installMount from './install.js'

const mount = (main, page_li) => {
  const [articleSync, articleUn] = articleMount(UI_BODY, main, page_li)
  let name = page_li[UI_COMP],
    installUn = installMount(main, name)

  const sync = (next_li) => {
    if (next_li[UI_COMP] !== name) {
      installUn()
      name = next_li[UI_COMP]
      installUn = installMount(main, name)
    }
    articleSync(next_li)
  }

  return [sync, $un([articleUn, () => installUn()])]
}

export default [tpl, mount]
