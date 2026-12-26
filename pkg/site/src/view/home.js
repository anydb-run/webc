import { $one, $un } from '@webc.site/ui/dom/_.js'
import textFit from '@webc.site/ui/textFit/_.js'
import tpl from '@webc.site/pug/home.pug'
import { HOME_BODY } from '../proto.js'
import articleMount from './article.js'

const mount = (main, page_li) => articleMount(HOME_BODY, main, page_li)

// Hydrate only the artwork and slogan fitting. The template owns text and navigation.
export const heroView = (mountMark, companion) => [
  tpl,
  (main, page_li) => {
    const [sync, un] = mount(main, page_li),
      mark = $one(main, 'HeroMark'),
      brief = $one(main, 'Brief'),
      un_li = [un]
    let fitSync
    if (brief) {
      const [refit, un_fit] = textFit(brief, 16, 26, '--hero-size')
      fitSync = refit
      un_li.push(un_fit)
    }
    if (mark) un_li.push(mountMark(mark, companion))
    return [
      (next_li) => {
        sync(next_li)
        fitSync?.()
      },
      $un(un_li)
    ]
  }
]

export default [tpl, mount]
