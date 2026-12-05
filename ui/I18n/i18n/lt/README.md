# Daug kalbų perjungimo mygtukas ir virtualaus slankiojimo pasirinkimo langas

Integruojamas `@i18n.site/lang` kalbų sąrašas, derinant `Box` ir `Scroll` – suteikiama kalbų keitimo patirtis be atnaujinimo.

## Naudojimo pavyzdys

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfeiso aprašymas

- Numanomas eksportas `I18n(dom, code_li, pop_dom, onPick)`: prijungia kalbos ikonos mygtuką ir grąžina `unmount()`
- Pavadintas eksportas `i18nOpen(pop_dom, code_li, onPick, onClose)`: tiesiogiai atidaro kalbos pasirinkimo langą
