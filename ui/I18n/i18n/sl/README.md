# Gumb za preklop jezikov in pojavno okno za izbiro z virtualnim pomikanjem

Integrira seznam jezikov iz `@i18n.site/lang` in s kombinacijo `Box` ter `Scroll` omogoča preklop jezika brez osveževanja strani.

## Primer uporabe

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Opis API

- Privzeti izvoz `I18n(dom, code_li, pop_dom, onPick)`: pripne gumb z jezikovno ikono in vrne `unmount()`
- Imenovani izvoz `i18nOpen(pop_dom, code_li, onPick, onClose)`: neposredno prikaže pojavno okno za izbiro jezika
