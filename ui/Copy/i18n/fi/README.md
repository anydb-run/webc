# Yhden napsautuksen kopiointikuvakepainikekomponentti (kuplavihjeellä ja automaattisella nollauksella)

Kompakti kuvakekopiointiohjain, joka näyttää tilan kelluvassa kuplavihjeessä hiiren osoituksen tai napsautuksen jälkeen ja nollautuu automaattisesti kahden sekunnin kuluttua.

## Käyttöesimerkki

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrien kuvaus

- `dom`: kiinnityskohteen solmu
- `textGet()`：toiminto, joka lukee kopioitavan tekstin jokaisella napsautuksella ja jonka on palautettava merkkijono
- Palautusarvo: `unmount()`-puhdistusfunktio, joka purkaa tapahtumat, ajastimen ja kielitilauksen
