import './base.js'
import { $i18n, onLang } from '@webc.site/i18n'
import { hrefOf } from '../../pkg/site/src/url.js'
import { $attr, $clear, $find, $get, $txt, $un } from '../../ui/dom/_.js'
import Http404 from '../../ui/Http404/_.js'
import { pjaxGo, pjaxHook } from '../../ui/pjax/_.js'

pjaxHook('http404', (main) => {
  const host = main.querySelector('#Http404Host')
  if (!host) return () => {}

  const ds = document.documentElement?.dataset || {},
    ext = ds.ext || '',
    curLang = () => document.documentElement?.getAttribute('lang') || 'zh'

  $clear(host)

  const [setHref, un_404] = Http404(
      host,
      hrefOf(curLang(), 'index', ext),
      (href) => pjaxGo(href)
    ),
    un_lang = onLang((lang) => {
      document.documentElement?.setAttribute('lang', lang)
      setHref(hrefOf(lang, 'index', ext))
      for (const el of $find(document.getElementById('NavMenu'), 'NavLink')) {
        const out = $get(el, 'data-out')
        if (out) $attr(el, 'href', hrefOf(lang, out, ext))
      }
    }),
    un_i18n = $i18n((title, home, nav_doc, ui, blog, about) => {
      document.title = '404 · ' + title
      const label_map = { home, nav_doc, ui, blog, about }
      for (const el of $find(document.getElementById('NavMenu'), 'NavLink')) {
        const key = $get(el, 'data-key')
        if (key && label_map[key]) $txt(el, label_map[key])
      }
    })

  return $un([un_lang, un_i18n, un_404])
})
