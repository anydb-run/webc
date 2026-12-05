# Hizkuntza-aldaketa-botoia eta biragintzako hautaketa-leihatila

Integrazio `@i18n.site/lang` hizkuntza-zerrenda, `Box` eta `Scroll` elementuekin batera, berrkargatu gabe hizkuntza aldatzeko esperientzia eskaintzeko.

## Erabilera-adibidea

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfazearen deskribapena

- `I18n(dom, code_li, pop_dom, onPick)` funtzioa lehenetsita esportatzen du: hizkuntzaren ikonoaren botoia muntatu eta `unmount()` itzultzen du
- `i18nOpen(pop_dom, code_li, onPick, onClose)` funtzioa esportatu: zuzenean erakutsi hizkuntza-aukeratzeko leihoa
