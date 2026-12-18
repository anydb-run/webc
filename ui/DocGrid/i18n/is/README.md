# Svarvirk beinagrind fyrir jafnaðar skjöl og síður

Svarvirkt netgripkerfi í hreinu stíl, endurnýtir `Lg`-layout-merki til að veita `.PageW` hámarksbreidd jöfnun ytri ramma, þriggja dálka skjöl (`.DocGrid`) og tví dálka sýningu (`.Col2`) layout reglur.

## Notkunardæmi

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Lýsing á stílflokkum

- `.PageW`：endurnota `--w-max` (sjálfgefið `1360px`) og `--pad-x` og tryggja að hún sé nákvæmlega stillt í jafnvægi við `.Nav` að vinstra og hægri (ekki þarf lengur að bæta við neikvæðum útjaðri fyrir hliðarstikur og annað innihald)
- `.DocGrid`: Þrír dálkar fylla út `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), á smá skjám fellist hægri `.Toc` sjálfkrafa saman og minnkar í einn dálk
- `.DocGrid.NoSide`: Tveggja dálka uppsetning án vinstri leiðsagnar.
- `.DocGrid.NoToc`: Þegar enginn hægri efnisýfirlit er til staðar er hægri dálkurinn leystur laus, leyfir að aðalefnið nýti afganginn af breiddinni (samhæft með `.WideSide` og `.NoSide`)
- `.DocGrid.WideSide`: Víkkar vinstri dálkinn (`--w-side-wide`, hentugt fyrir tímalínukort efnisýfirlit), minnkar í einn dálk undir `860px`
- `.Col2`: Tveggja dálka ílát með jafnbreiddum dálkum (notað ásamt undirdálkum af gerðinni `.Col`). Undir `900px` fellst það saman í einn dálk.
