# Gumb za prebacivanje jezika i iskačući prozor za odabir putem virtualnog pomicanja

Integrira popis jezika iz `@i18n.site/lang` te, u kombinaciji s `Box` i `Scroll`, omogućuje prebacivanje jezika bez osvježavanja stranice

## Primjer uporabe

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis sučelja

- Zadani izvoz `I18n(dom, code_li, pop_dom, onPick)`: pričvršćuje gumb s ikonom jezika i vraća `unmount()`
- Imenovani izvoz `i18nOpen(pop_dom, code_li, onPick, onClose)`: izravno otvara prozor za odabir jezika
