# Botwm newid iaith a ffenest pop-up dewis sgrolio rhithiol

Integreiwch restr iaith `@i18n.site/lang`, gan gyfuno `Box` a `Scroll` i ddarparu profiad newid iaith heb adnewyddu.

## Enghraifft o ddefnydd

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Disgrifiad o'r rhyngwyneb

- Arfynhwysiad rhagosodedig `I18n(dom, code_li, pop_dom, onPick)`: mowntio botwm eicon iaith ac yn dychwelyd `unmount()`
- Arfynhwysiad enwedig `i18nOpen(pop_dom, code_li, onPick, onClose)`: agor ffeneth dewis iaith yn uniongyrchol
