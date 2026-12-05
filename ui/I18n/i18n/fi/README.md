# Kieleen vaihtamisen nappi ja virtuaaliskrollauksen valintaikkuna

Yhdistää `@i18n.site/lang`-kielilistan `Box`in ja `Scroll`in kanssa ja tarjoaa päivityksettömän kielenvaihtokokemuksen.

## Käyttöesimerkki

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Rajapintakuvaus

- Oletusviennä `I18n(dom, code_li, pop_dom, onPick)`: kiinnittää kielikuvakkeen napin ja palauttaa `unmount()`
- Nimeetty viennä `i18nOpen(pop_dom, code_li, onPick, onClose)`: avaa kielivalintaikkunan suoraan
