import tpl from '@webc.site/pug/ui.pug'
import { UI_BODY } from '../proto.js'
import articleMount from './article.js'

export default [tpl, (main, page_li) => articleMount(UI_BODY, main, page_li)]
