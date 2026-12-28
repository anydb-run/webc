import { FONT_MATH } from '@webc.site/meta'
import { altHreflangLi } from '../url.js'
import { headHtml } from '../seo/head.js'
import { FLAG_MATH } from '../proto.js'

// Sync canonical, hreflang, OpenGraph and JSON-LD tags after client navigation
export const metaSyncMake = (site, lang_li, s3) => (page, lang, out) => {
    const head = document.head,
      alternate = s3 ? '' : altHreflangLi(site, lang_li, out)
    for (const el of head.querySelectorAll('[data-seo]')) el.remove()
    head.insertAdjacentHTML(
      'beforeend',
      headHtml(site, lang, out, page, alternate)
    )
  },
  // Lazy-load math webfont stylesheet only when navigating to a formula page
  mathEnsure = async (flags) => {
    if (!(flags & FLAG_MATH) || !FONT_MATH) return
    if (document.head.querySelector('[data-webc-math]')) return
    const { mathFontEnsure } = await import('@webc.site/ui/math/font.js')
    mathFontEnsure(FONT_MATH)
  }
