# Butoane de comutare a limbilor și fereastră de selecție cu derulare virtuală

Integrează lista de limbi `@i18n.site/lang` și, combinând `Box` cu `Scroll`, oferă o experiență de comutare a limbii fără reîncărcare.

## Exemplu de utilizare

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Descrierea interfeței

- Exportul implicit `I18n(dom, code_li, pop_dom, onPick)`: montează butonul de iconiță de limbă și returnează `unmount()`
- Exportul numit `i18nOpen(pop_dom, code_li, onPick, onClose)`: deschide direct fereastra de selecție a limbii
