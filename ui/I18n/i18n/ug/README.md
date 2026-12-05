# كۆپ تىللىق ئالماشتۇرۇش كۇنۇپكىسى ۋە ۋيرتۇئال سىيرىلىش تاللاش پەردىسى

`@i18n.site/lang` تىل تىزىملىكىنى بىرلەشتۈرۈپ، `Box` ۋە `Scroll` بىلەن بىرلىكتە سەھىپىنى يېڭىلىماي تىل ئالماشتۇرۇش تەجرىبىسىنى تەمىنلەيدۇ.

## ئىشلىتىش مىسالى

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ئارايلىنىش چۈشەندۈرۈشى

- ئالدىن بەلگىلەنگەن ھالدا `I18n(dom, code_li, pop_dom, onPick)` نى ئېكسپورت قىلىدۇ: تىل سىنبەلگىسى كۇنۇپكىسىنى ئورۇنلاشتۇرۇپ، `unmount()` نى قايتۇرىدۇ
- `i18nOpen(pop_dom, code_li, onPick, onClose)` نى نام بېرىپ ئېكسپورت قىلىش: تىل تاللاش كۆزنىكىنى بىۋاسىتە ئاچىدۇ
