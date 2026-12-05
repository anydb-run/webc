# Przycisk przełączania języka i okno dialogowe wyboru z wirtualnym przewijaniem

Integruje listę języków z `@i18n.site/lang`, łączy `Box` i `Scroll`, zapewniając przełączanie języka bez odświeżania strony.

## Przykład użycia

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis interfejsu

- Domyślny eksport `I18n(dom, code_li, pop_dom, onPick)`: montuje przycik ikony języka i zwraca `unmount()`
- Nazwany eksport `i18nOpen(pop_dom, code_li, onPick, onClose)`: bezpośrednio otwiera okno wyboru języka
