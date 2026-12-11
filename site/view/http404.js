import { $i18n, onLang } from '@webc.site/i18n'
import { hrefOf } from '../../pkg/site/src/url.js'
import { $attr, $clear, $find, $get, $txt, $un } from '../../ui/dom/_.js'
import Http404 from '../../ui/Http404/_.js'
import { CTX_EXT, CTX_LANG } from '../proto.js'
import tpl from '../pug/404.pug'

const mount = (main_el, _page_li, _side_li, ctx_li, go) => {
  const host = main_el.querySelector('#Http404Host')
  if (!host) return [() => {}, () => {}]

  const ext = ctx_li[CTX_EXT] || '',
    curLang = () =>
      document.documentElement?.getAttribute('lang') ||
      ctx_li[CTX_LANG] ||
      'zh',
    navMenuEl = () => document.getElementById('NavMenu')

  $clear(host)

  const [setHref, un_404] = Http404(host, {
      home_href: hrefOf(curLang(), 'index', ext),
      onHome: (href) => go(href)
    }),
    un_lang = onLang((lang) => {
      document.documentElement?.setAttribute('lang', lang)
      setHref(hrefOf(lang, 'index', ext))
      for (const el of $find(navMenuEl(), 'NavLink')) {
        const out = $get(el, 'data-out')
        if (out) $attr(el, 'href', hrefOf(lang, out, ext))
      }
    }),
    un_i18n = $i18n((title, home, nav_doc, ui, blog, about) => {
      document.title = '404 · ' + title
      const label_li = [
        ['home', home],
        ['nav_doc', nav_doc],
        ['ui', ui],
        ['blog', blog],
        ['about', about]
      ]
      for (const el of $find(navMenuEl(), 'NavLink')) {
        const key = $get(el, 'data-key'),
          hit = label_li.find(([k]) => k === key)
        if (hit && hit[1]) $txt(el, hit[1])
      }
    }),
    unmount = $un([un_lang, un_i18n, un_404])

  return [() => {}, unmount]
}

export default [tpl, mount]
