# Többnyelvű váltógomb és virtuális görgetéses kiválasztási pop-up ablak

Integrálja az `@i18n.site/lang` nyelvjegyzéket, és a `Box` valamint a `Scroll` segítségével frissítés nélküli nyelvváltási élményt kínál.

## Használati példa

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfészleírás

- Alapértelmezés szerint exportálja az `I18n(dom, code_li, pop_dom, onPick)` függvényt: csatolja a nyelvi ikon gombját, és visszaadja az `unmount()` függvényt
- Név szerinti exportálás az `i18nOpen(pop_dom, code_li, onPick, onClose)` függvényhez: közvetlenül megjeleníti a nyelvválasztó ablakot
