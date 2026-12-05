# Mga button para sa pagpapalit ng wika at popup para sa pagpili gamit ang virtual scrolling

Isinama ang listahan ng wika ng `@i18n.site/lang`, at pinagsama ang `Box` at `Scroll` upang magbigay ng karanasan sa pagpapalit ng wika nang walang refresh.

## Halimbawa ng paggamit

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Paglalarawan ng interface

- Ang default export na `I18n(dom, code_li, pop_dom, onPick)`：nag-mo-mount ng button ng icon ng wika at nagbabalik ng `unmount()`
- Ang named export na `i18nOpen(pop_dom, code_li, onPick, onClose)`：direktang binubuksan ang window para sa pagpili ng wika
