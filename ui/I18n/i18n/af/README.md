# Meertalige omskakelknoppie en virtuele rolkeusevenster

Integreer die `@i18n.site/lang` taallys en bied, saam met `Box` en `Scroll`, 'n taalomskakelervaring sonder herlaai.

## Gebruikvoorbeeld

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Koppelvlaktoelichting

- Verstek-eksport `I18n(dom, code_li, pop_dom, onPick)`: heg die taalikoonknoppie en gee `unmount()` terug
- Benaming-eksport `i18nOpen(pop_dom, code_li, onPick, onClose)`: spring direk die taalkeusevenster oop
