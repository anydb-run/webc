# @webc.site/rx

Toiminnallisiin komponentteihin suunnattu kevyt reaktiivinen primitiivikirjasto, joka palauttaa arvoja taulukoista eikä käytä luokkien instansseja.

Tarjoaa muuttuvan tilasäiliön `val`, useista lähteistä johdetun arvon `calc` sekä sivuvaikutusten sitomisen `bind`. Koko paketti on vain 30 riviä pitkä eikä sisällä ulkoisia riippuvuuksia.

## Käytä

Esimerkki on peräisin tiedostosta [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Luo reaktiivinen arvo [lukutoiminto, kirjoitustoiminto, tilaustoiminto] sekä johdettu laskennallinen arvo
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Päivitetään lähteen tila, mikä käynnistää automaattisesti johdannaisarvojen uudelleenlaskennan ja sidotut takaisinkutsut
countSet(3)

// Siivotaan sivuvaikutusten sitoumukset ja johdannaisseurannat
unBind()
stopCalc()
```

## Rajapinta

### val

`val(init)` luo tilasäiliön ja palauttaa kolmikkom `[get, set, sub]`:

- `get()`：Lue nykyinen tila-arvo
- `set(next)`：poistaa duplikaatit vertaamalla `Object.is`-metodilla; arvon muuttuessa kaikki tilaajat saavat ilmoituksen ja uusi arvo palautetaan
- `sub(fn)` rekisteröi muutoskutsun `fn(cur)` ja palauttaa tilauksen purkutoiminnon `() => boolean`

### calc

`calc(dep_li, fn)` tuottaa riippuvuuslähteen taulukon perusteella vain-lukuiseen reaktiiviseen arvoon perustuvan kolmikkomuotoisen tuloksen `[get, stop, sub]`:

- dep_li: riippuvuuksien tilaluettelo, jossa jokainen alkio on reaktiivinen lähde muodossa `[get, ..., sub]`
- fn(...values): puhdas funktio, joka vastaanottaa kunkin riippuvuuden nykyisen arvon ja laskee johdetun tuloksen
- `stop()`：Peruu kerralla kaikki tilaukset kaikista ylävirran riippuvuuksista. Sen voi kutsua komponentin purkamisen yhteydessä.

### bind

`bind(src, fn)` kutsuu välittömästi kerran funktion `fn(src[0]())` nykyisellä arvolla ja alkaa sen jälkeen seurata myöhempiä muutoksia.

Palauttaa tilauksen purkamisen funktion, joka yhdistetään suoraan komponentin `unmount()`-puhdistusprosessiin.
