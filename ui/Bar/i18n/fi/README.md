# Viiveellä näkyviin tuleva yläreunan latauspalkki (tukee yksittäistapausta, idempotenssia ja rinnakkaislukua)

Näyttää näkymän yläreunassa viiveellä näkyviin tulevan latauspalkin. Oletusviive on 200 ms, jotta nopeiden pyyntöiden välkkymys vältetään. Useat rinnakkaiset kutsut yhdistetään automaattisesti samaksi latauspalkiksi.

## Yhdistämisen avainkohdat

Yksittäinen epäsynkroninen tehtävä voidaan antaa suoraan `barRun(fn):lle`; ajanlasku pysähtyy, kun suoritus päättyy tai virhe heitetään. Manuaalisessa yhdistämisessä on tallennettava oma `done`-arvo jokaiselle `barStart()`-kutsulle. Esimerkiksi annetaan `() => barStart()` [reitinsoittimen](https://webc.site/zh/ui/router) `setOnStart`-toiminnolle, ja reitinsoitin kutsuu sitä tämän navigoinnin päättyessä.

## Käyttöesimerkki

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametrit ja exportit

- `barStart(delay_ms = 200, host = null)`: Käynnistää latauslaskennan ja palauttaa idempotentin `done()`-lopetustoiminnon, jonka toistuva kutsuminen on turvallista
- `barRun(fn, delay_ms = 200, host = null)`: Pakkaa asynkronisen tehtävän, käynnistää ja lopettaa latauspalkin automaattisesti sekä palauttaa tehtävän tuloksen
- `barDone(host)`: Pakottaa latauspalkin päätymään ja poistaa sen määritetystä isännästä
- `delay_ms`: Viive näkyviin tulemiseen millisekunteina, `0` tarkoittaa välitöntä näkyviintymistä
- `host`: Kiinnityskontainerin solmu, oletuksena `document.body`
- Oletusexportti on sama kuin `barStart`
