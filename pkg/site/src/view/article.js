import '@webc.site/ui/Md/_.styl'
import { mdHydrate } from '@webc.site/ui/Md/hydrate.js'

// Only enhance the article owned by this page, never a nested component demo.
export default (body_idx, main, page_li) => {
  const bind = () => (body ? mdHydrate(main.querySelector('article.Md')) : null)
  let body = page_li[body_idx],
    un_md = bind()
  const sync = (next_li) => {
    if (body === next_li[body_idx]) return
    body = next_li[body_idx]
    un_md?.()
    un_md = bind()
  }
  return [sync, () => un_md?.()]
}
