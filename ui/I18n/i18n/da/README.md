# Knap til sprogskift og pop-up-vindue til valg i virtuel rulleliste

Integrér sproglisten fra `@i18n.site/lang` og kombiner den med `Box` og `Scroll` for at tilbyde en sprogskiftoplevelse uden sideopdatering.

## Brugseksempel

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Beskrivelse af grænsefladen

- Standardeksporterer `I18n(dom, code_li, pop_dom, onPick)`: monterer sprogikonknappen og returnerer `unmount()`
- Navngiv og eksporter `i18nOpen(pop_dom, code_li, onPick, onClose)`: Åbn sprogvalgsvinduet direkte
