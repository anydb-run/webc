# Reaktiivisen dokumentin ja sivun kohdistettu asettelurunko

Puhtaasti tyylillinen reaktiivinen ruudukkojärjestelmä, joka hyödyntää `Lg`-asettelutunnuksia ja määrittelee `.PageW`-luokan enimmäisleveydellä kohdistetun kehystyksen, kolmikolumnisen dokumentin (`.DocGrid`) ja kaksipylväisen esittelyn (`.Col2`) asetteluohjeet.

## Yhdistämisen tärkeimmät kohdat

Importoi tyylit sivun päätepisteessä ja sijoita olemassa olevat solut vasemman palkin, pääsisällön ja sisällysluettelon järjestyksessä. Jos sisällysluetteloa ei ole, lisää säiliöön `NoToc`; jos sivupalkkia ei ole, lisää `NoSide`. Murtospisteiden vaihto hoituu CSS:llä, joten sivun ei tarvitse rekisteröidä ikkunan koon kuuntelijaa.

## Käyttöesimerkki

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Tyyli-luokkien kuvaus

- `.PageW`：Käytetään uudelleen arvoja `--w-max` (oletusarvo `1360px`) ja `--pad-x`, ja pidetään `.Nav`-elementin kanssa vasen-oikea-pikselitarkka kohdistus (sivupalkin ja muun sisällön negatiivista marginaalikorjausta ei enää tarvita)
- `.DocGrid` saa pääsisällön täyttämään vasemman ja oikean palkin välisen jäljelle jäävän leveyden. Sivupalkin enimmäisleveys on `236px` ja sisällysluettelon enimmäisleveys `216px`; niiden leveydet rajoitetaan lisäksi säiliön leveyden `34%`:iin ja `24%`:iin. Kun näytön leveys on enintään `1100px`, oikeanpuoleinen `.Toc` piilotetaan, ja kun leveys on enintään `760px`, asettelu supistuu yhdeksi sarakkeeksi.
- `.DocGrid.NoSide`: Kahden sarakkeen asetelma ilman vasenta navigointipalkkia
- `.DocGrid.NoToc`: Kun oikeanpuoleista sisällysluetteloa ei ole, oikea pylväs vapautetaan, jolloin pääsisältöalue voi käyttää jäljellä olevaa leveyttä (yhteensopiva `.WideSide`- ja `.NoSide`-luokkien kanssa)
- `.DocGrid.WideSide` kasvattaa sivupalkin enimmäisleveyden arvoon `252px`, mikä sopii aikajana-kortteihin. Kun näytön leveys on enintään `1180px`, sisällysluettelo piilotetaan, ja kun leveys on enintään `860px`, asettelu supistuu yhdeksi sarakkeeksi.
- `.Col2` jakaa Flexin avulla kaksi `.Col`-alasaraketta yhtä leveiksi. Kun näytön leveys on enintään `900px`, sarakkeet asetetaan pystysuuntaan.
