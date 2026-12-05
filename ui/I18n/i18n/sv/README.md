# Flerspråkig växlingsknapp och popup för val i virtuell rullning

Integrera språklistan från `@i18n.site/lang` och kombinera den med `Box` och `Scroll` för en språkbytesupplevelse utan sidfornyelse.

## Användningsexempel

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Gränssnittsbeskrivning

- Standardexporterar `I18n(dom, code_li, pop_dom, onPick)`: monterar språkikonsknappen och returnerar `unmount()`
- Namnge och exportera `i18nOpen(pop_dom, code_li, onPick, onClose)`: öppnar språkvalsfönstret direkt
