# Reaktiivisen dokumentin ja sivun kohdistettu asettelurunko

Puhtaasti tyylillinen reaktiivinen ruudukkojärjestelmä, joka hyödyntää `Lg`-asettelutunnuksia ja määrittelee `.PageW`-luokan enimmäisleveydellä kohdistetun kehystyksen, kolmikolumnisen dokumentin (`.DocGrid`) ja kaksipylväisen esittelyn (`.Col2`) asetteluohjeet.

## Käyttöesimerkki

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Tyyli-luokkien kuvaus

- `.PageW`：Käytetään uudelleen arvoja `--w-max` (oletusarvo `1360px`) ja `--pad-x`, ja pidetään `.Nav`-elementin kanssa vasen-oikea-pikselitarkka kohdistus (sivupalkin ja muun sisällön negatiivista marginaalikorjausta ei enää tarvita)
- `.DocGrid`: Kolme pylvästä täyttävät `.PageW`-alueen (`--w-side` + `minmax(0, 1fr)` + `--w-toc`). Kapealla näytöllä oikeanpuoleinen `.Toc` taitetaan automaattisesti ja asettelu supistuu yhdeksi pylvääksi
- `.DocGrid.NoSide`: Kahden sarakkeen asetelma ilman vasenta navigointipalkkia
- `.DocGrid.NoToc`: Kun oikeanpuoleista sisällysluetteloa ei ole, oikea pylväs vapautetaan, jolloin pääsisältöalue voi käyttää jäljellä olevaa leveyttä (yhteensopiva `.WideSide`- ja `.NoSide`-luokkien kanssa)
- `.DocGrid.WideSide`: Leventää vasenta pylvästä (`--w-side-wide`, sopii esim. aikajanakorttien sisällysluetteloille). Alle `860px`-leveydellä asettelu supistuu yhdeksi pylvääksi
- `.Col2`: Kahden yhtä leveän sarakkeen säiliö (käytetään yhdessä `.Col`-alapalkkien kanssa), alle `900px` näytöillä asetelma muuttuu yhdeksi sarakkeeksi
