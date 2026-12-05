# Kitufe cha kubadilisha lugha na dirisha la pop-up la kuchagua kupitia kuzungusha kwa kidijitali

Jumuisha orodha ya lugha ya `@i18n.site/lang`, kwa kuunganisha `Box` na `Scroll` ili kutoa uzoefu wa kubadilisha lugha bila kupakia upya.

## Mfano wa matumizi

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Maelezo ya kiolesura

- Kwa default, inatoa `I18n(dom, code_li, pop_dom, onPick)`: huunganisha kitufe cha ishara ya lugha na kurudisha `unmount()`
- Kwa jina, inatoa `i18nOpen(pop_dom, code_li, onPick, onClose)`: hufungua moja kwa moja dirisha la kuchagua lugha
