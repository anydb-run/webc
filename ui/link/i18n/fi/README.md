# Sivustonsisäisten linkkien päivitysvapaa ohjaus ja ulkoisten linkkien avaaminen uudessa välilehdessä

Selaimen puolelle suunnattu puhdas JS-työkalu linkkien luokitteluun ja napsautusten estämiseen. Saman lähteen HTML-linkit ohjataan reitittimen hallintaan, ja ulkoiset linkit avautuvat automaattisesti uudessa ikkunassa (vain web-ympäristöissä).

## Integroinnin avainkohdat

Jos kontainerissa on useita dynaamisia linkkejä, `linkBind(root, onNav)` sitotaan vain kerran. `onNav` vastaanottaa kohdeosoitteen, tiedon siitä onko kyseessä sama sivu, ankkurin sekä alkuperäisen linkin. Sivuja, jotka [reititin](https://webc.site/zh/ui/router) on jo ottanut hallintaansa, ei tarvitse sitoa uudelleen. Kun kontaineri irrotetaan, suorita palautettu irtisidontafunktio.

## Käyttöesimerkki

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## Viedyt rajapinnat

- `selfLink(a, e, skip_li?, local?)`: Estää saman lähteen HTML-linkin oletusarvoisen siirtymän ja palauttaa `[url, same_doc, hash]` (ulkoinen linkki täydennetään automaattisesti `target="_blank"`- ja `rel="noopener noreferrer"`-attribuuteilla, ja funktio palauttaa `null`)
- `linkBind(root, onNav, skip_li?, local?)`: Välittää `click`-tapahtuman kontainerissa. Takaisinkutsun merkintä on `(url, same_doc, hash, link)`, ja funktio palauttaa poiston funktion
- `DEFAULT_SKIP_LI`: Oletusarvoisesti ohitettavat staattisten resurssien etuliitteet (`/static/`, `/ls/`, `/font/` jne.)
- `local` on oletusarvoisesti `false`. Paikallisten tiedostojen esikatselussa arvon asettaminen `true`:ksi estää saman protokollan juuripolku- ja ankkurilinkit.
