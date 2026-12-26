# Elementin ulkopuolisen napsautuksen seuranta

Seuraa sivun napsautustapahtumia ja käynnistää takaisinkutsun, kun napsautuksen kohde ei ole määritellyn juurisolmun sisällä. Soveltuu kelluvien kerrosten ja alaspäin avautuvien valikoiden sulkemiseen.

## Yhdistämisen keskeiset kohdat

Syötä suojeltava juurisolmu ja `fn(event)`. Juurisolmussa ja sen alisolmuissa tapahtuvia napsautuksia ei käsitellä. Kun ponnahduspaneeli suljetaan, kutsutaan palautettua irrotusfunktioa; kun se avataan uudelleen, funktio liitetään uudelleen, jotta jo piilotettu ponnahduspaneeli ei enää reagoi napsautuksiin.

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
