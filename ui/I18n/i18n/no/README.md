# Knapp for språkveksling og popup for valg i virtuell rulling

Integrer språklisten fra `@i18n.site/lang` og kombiner den med `Box` og `Scroll` for en oppdateringsfri språkbytteopplevelse.

## Se eksempel nedenfor for hvordan du bruker dette.

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Grensesnittbeskrivelse

- Standardeksporterer `I18n(dom, code_li, pop_dom, onPick)`: Monterer språkikonknappen og returnerer `unmount()`
- Navngitt eksporterer `i18nOpen(pop_dom, code_li, onPick, onClose)`: Viser språkvalgsvinduet direkte
