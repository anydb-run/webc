# Elementin ulkopuolisen napsautuksen seuranta

Seuraa sivun napsautustapahtumia ja käynnistää takaisinkutsun, kun napsautuksen kohde ei ole määritellyn juurisolmun sisällä. Soveltuu kelluvien kerrosten ja alaspäin avautuvien valikoiden sulkemiseen.

## Käyttöesimerkki

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametrit ja palautusarvot

- `root`: Rajasolmu, jonka sisällä tapahtuvat napsautukset eivät käynnistä takaisinkutsua
- `fn(event)`: Takaisinkutsufunktio, joka käynnistyy ulkopuolisella alueella tapahtuvasta napsautuksesta
- Palauttaa siivousfunktion, jolla globaali napsautusseuranta poistetaan
