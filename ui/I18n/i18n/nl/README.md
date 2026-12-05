# Knop voor talwisseling en pop-up voor selectie in virtuele scrollweergave

Integreer de taalenslijst van `@i18n.site/lang` en combineer deze met `Box` en `Scroll` voor een moeiteloze taalwisseling zonder de pagina te verversen.

## Gebruiksvoorbeeld

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfacebeschrijving

- Standaard exporteert het `I18n(dom, code_li, pop_dom, onPick)`: koppelt de taalicoonknop en retourneert `unmount()`
- Genaamde export `i18nOpen(pop_dom, code_li, onPick, onClose)`: opent direct het taalselectievenster
