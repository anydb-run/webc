import { onLang } from '@webc.site/ui/$i18n/_.js'
import { $clear, $un } from '@webc.site/ui/dom/_.js'
import Http404 from '@webc.site/ui/Http404/_.js'
import tpl from '@webc.site/pug/404.pug'
import { CTX_LANG } from '../proto.js'
import { hrefOf } from '../url.js'

const mount = (main_el, _page_li, _side_li, ctx_li, go) => {
  const host = main_el.querySelector('#Http404Host')
  $clear(host)

  const [setHref, un_404] = Http404(
      host,
      hrefOf(ctx_li[CTX_LANG], 'index'),
      (href) => go(href)
    ),
    un_lang = onLang((lang) => setHref(hrefOf(lang, 'index')))

  return [() => {}, $un([un_lang, un_404])]
}

export default [tpl, mount]
