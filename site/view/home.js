import { $one, $un } from '../../ui/dom/_.js'
import { HOME_BODY } from '../proto.js'
import tpl from '../pug/home.pug'
import articleMount from './article.js'
import logoMount from './logo/_.js'

const mount = (main, page_li) => {
  const [sync, un] = articleMount(HOME_BODY, main, page_li)
  return [sync, $un([un, logoMount($one(main, 'HomeLogo'))])]
}

export default [tpl, mount]
