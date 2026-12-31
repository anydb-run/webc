import '@webc.site/ui/Md/_.styl'
import { mdHydrate } from '@webc.site/ui/Md/hydrate.js'

// Only enhance the article owned by this page, never a nested component demo.
export default (body_idx, main, page_li) => {
  const bind = () => {
    const art = body !== '' && main.querySelector('article.Md')
    return art ? mdHydrate(art) : null
  }
  let body = page_li[body_idx],
    un_md = bind()
  const sync = (next_li) => {
    if (body === next_li[body_idx]) return false
    body = next_li[body_idx]
    un_md?.()
    un_md = bind()
    return true
  }
  return [sync, () => un_md?.()]
}
