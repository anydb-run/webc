# Flerspråkig bytteknapp og popup for val i virtuell rulling

Integrer språklista frå `@i18n.site/lang` og kombiner henne med `Box` og `Scroll` for å tilby ei oppleving med språkskifte utan sideoppfrisking.

## Bruksempel

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Dokumentasjon av grensesnittet

- Standardeksport `I18n(dom, code_li, pop_dom, onPick)`: monterar språkikonknappen og returnerer `unmount()`
- Namnsett eksport `i18nOpen(pop_dom, code_li, onPick, onClose)`: opnar språkvalvindauet direkte
