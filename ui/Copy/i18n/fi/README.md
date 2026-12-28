# Yhden napsautuksen kopiointikuvakepainikekomponentti (kuplavihjeellä ja automaattisella nollauksella)

Kohdistettaessa näytetään »Kopioi«. Kun leikepöytään on kopioitu, näytetään »Kopioitu«, ja jos selain estää kirjoituksen, näytetään »Kopiointi epäonnistui«. Vihje palautuu automaattisesti kahden sekunnin kuluttua.

## Integroinnin keskeiset kohdat

Välitä tekstin hakufunktio `Copy(dom, textGet)`-kutsuun. Esimerkiksi syöttökentän sisällön kopioimiseen käytetään `Copy(dom, () => input.value)`, jolloin arvo luetaan vasta napsautuksen yhteydessä. Tekstin muuttuessa komponenttia ei tarvitse liittää uudelleen. Poistuttaessa sivulta kutsu palautettua purkufunktiota.

## Käyttöesimerkki

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametrien kuvaus

- `dom`: kiinnityskohteen solmu
- `textGet()`：toiminto, joka lukee kopioitavan tekstin jokaisella napsautuksella ja jonka on palautettava merkkijono
- Palautusarvo: `unmount()`-puhdistusfunktio, joka purkaa tapahtumat, ajastimen ja kielitilauksen
