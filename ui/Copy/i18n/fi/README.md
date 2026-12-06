# Yhden napsautuksen kopiointikuvakepainikekomponentti (kuplavihjeellä ja automaattisella nollauksella)

Kompakti kuvakekopiointiohjain, joka näyttää tilan kelluvassa kuplavihjeessä hiiren osoituksen tai napsautuksen jälkeen ja nollautuu automaattisesti kahden sekunnin kuluttua.

## Käyttöesimerkki

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrien kuvaus

- `dom`: kiinnityskohteen solmu
- `textGet`: kopioitava merkkijono tai tekstin lukemiseen käytettävä funktio `() => string`
- Palautusarvo: `unmount()`-puhdistusfunktio, joka purkaa tapahtumat, ajastimen ja kielitilauksen
