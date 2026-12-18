import { $i18n, onLang } from '../../ui/$i18n/_.js'
import { hrefOf } from '../../pkg/site/src/url.js'
import { $attr, $clear, $find, $get, $txt, $un } from '../../ui/dom/_.js'
import Http404 from '../../ui/Http404/_.js'
import { CTX_EXT, CTX_LANG } from '../proto.js'
import tpl from '../pug/404.pug'

const mount = (main_el, _page_li, _side_li, ctx_li, go) => {
  const host = main_el.querySelector('#Http404Host'),
    ext = ctx_li[CTX_EXT],
    navMenuEl = () => document.getElementById('NavMenu')

  $clear(host)

  const [setHref, un_404] = Http404(
      host,
      hrefOf(ctx_li[CTX_LANG], 'index', ext),
      (href) => go(href)
    ),
    un_lang = onLang((lang) => {
      setHref(hrefOf(lang, 'index', ext))
      for (const el of $find(navMenuEl(), 'NavLink')) {
        const out = $get(el, 'data-out')
        if (out) $attr(el, 'href', hrefOf(lang, out, ext))
      }
    }),
    un_i18n = $i18n((title, home, nav_doc, ui, blog, about) => {
      document.title = '404 · ' + title
      const label = { home, nav_doc, ui, blog, about }
      for (const el of $find(navMenuEl(), 'NavLink')) {
        const text = label[$get(el, 'data-key')]
        if (text) $txt(el, text)
      }
    }),
    unmount = $un([un_lang, un_i18n, un_404])

  return [() => {}, unmount]
}

export default [tpl, mount]
