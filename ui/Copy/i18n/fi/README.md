# Yhden napsautuksen kopiointipainikekomponentti (onnistumistilailmoituksella ja automaattisella nollaamisella)

Ristialustallinen kopioinnin ohjain, joka toimii Webissä ja Lynxissä samojen funktionaalisten primitiivien avulla.

## Käyttöesimerkki

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrien kuvaus

- `dom`: kiinnityskohteen solmu
- `textGet`: kopioinnin yhteydessä kopioitava teksti lukeva funktio `() => string`
- Palautusarvo: `unmount()`-siivousfunktio, joka tuhoaa tapahtuma- ja kielitilaukset
