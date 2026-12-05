# Кўп тилли алмаштириш тугмаси ва виртуал скроллаш танлов поп-апи

`@i18n.site/lang` til roʻyxatini integratsiya qilib, `Box` va `Scroll` elementlaridan foydalanib, sahifani yangilamadan tilni almashtirish imkonini taqdim etadi.

## Foydalanish misoli

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfeys tavsifi

- Ички `I18n(dom, code_li, pop_dom, onPick)` функцияси: тил белгиси тугмасини ўрнатади ва `unmount()` функциясини қайтаради
- Ташқи `i18nOpen(pop_dom, code_li, onPick, onClose)` функцияси: тил танлаш ойнасини тўғридан-тўғри очади
