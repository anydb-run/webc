# Mitmekeelse vahetamise nupp ja virtuaalse kerimise valikupop-up

Integreerige `@i18n.site/lang` keelte loend, kasutades koos `Box` ja `Scroll` värskendamata keele vahetamise kogemuse saavutamiseks.

## Kasutusnäide

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Liideseseletus

- Vaikimisi eksport `I18n(dom, code_li, pop_dom, onPick)`: kinnitab keeleikooni nupu ja tagastab `unmount()`
- Nimetatud eksport `i18nOpen(pop_dom, code_li, onPick, onClose)`: avab keelevalikuakna otse
