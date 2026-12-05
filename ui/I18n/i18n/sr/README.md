# Дугме за преbacivanje jezika i prozor za izbor putem virtuelnog skrolovanja

Integriše spisak jezika iz `@i18n.site/lang` i, u kombinaciji sa `Box` i `Scroll`, omogućava prebacivanje jezika bez osvežavanja stranice.

## Primer upotrebe

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis interfejsa

- Podrazumevano izvozi `I18n(dom, code_li, pop_dom, onPick)`: montira dugme sa ikonom jezika i vraća `unmount()`
- Imenovano izvozi `i18nOpen(pop_dom, code_li, onPick, onClose)`: direktno otvara prozor za izbor jezika
