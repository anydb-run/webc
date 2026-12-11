import { $un } from '../../ui/dom/_.js'
import { mdHydrate } from '../../ui/Md/_.js'
import { HOME_BODY } from '../proto.js'
import tpl from '../pug/home.pug'

const mount = (main_el, page_li) => {
  let prev_body = page_li?.[HOME_BODY],
    un_md = mdHydrate(main_el)

  const sync = (next_page_li) => {
      const next_body = next_page_li?.[HOME_BODY]
      if (next_body !== prev_body) {
        un_md?.()
        prev_body = next_body
        un_md = mdHydrate(main_el)
      }
    },
    unmount = $un([() => un_md?.()])

  return [sync, unmount]
}

export default [tpl, mount]
