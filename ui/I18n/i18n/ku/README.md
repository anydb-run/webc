# Dûmên guhertina zimanî û pencera hilbijartina skrola virtual

Lihevhatina lîsteya zimanên `@i18n.site/lang` bi `Box` û `Scroll` re, ezmûneke guherandina ziman bê nûvekirina rûpelê pêşkêş dike.

## Mînaka bikaranînê

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Danasîna navberrûyê

- Bi awayê bingehîn `I18n(dom, code_li, pop_dom, onPick)` derdixe: bişkojka îkona ziman saz dike û `unmount()` vedigere
- navê fonksiyonê `i18nOpen(pop_dom, code_li, onPick, onClose)` derxist: rasterast pencera hilbijartina ziman vedike
