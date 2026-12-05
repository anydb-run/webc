# Tlačidlo na prepínanie jazykov a vyskakovacie okno na výber pri virtuálnom posúvaní

Integrujte zoznam jazykov `@i18n.site/lang` a spolu s komponentami `Box` a `Scroll` zabezpečte prepínanie jazyka bez načítavania stránky.

## Príklad použitia

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Popis rozhrania

- Predvolene exportuje `I18n(dom, code_li, pop_dom, onPick)`: pripojí tlačidlo s jazykovou ikonou a vráti `unmount()`
- Exportovať názov `i18nOpen(pop_dom, code_li, onPick, onClose)`: priamo otvoriť okno výberu jazyka
