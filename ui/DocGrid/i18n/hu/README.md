# Reszponzív dokumentum- és oldaligazítási elrendezési váz

Tiszta stílusú reszponzív rácsrendszer, amely az `Lg` elrendezési tokenek újrahasznosításával definiálja a `.PageW` maximális szélességű igazítókeret, a háromoszlopos dokumentum- (`.DocGrid`) és a kétoszlopos bemutató- (`.Col2`) elrendezési szabályokat.

## Használati példák

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stílusosztályok ismertetője

- `.PageW`: a `--w-max` (alapértelmezés: `1360px`) és a `--pad-x` tokenek felhasználásával bal- és jobbról pixelre pontosan igazít a `.Nav` elemhez
- `.DocGrid`: három oszloppal kitölti a `.PageW` szélességét (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), szűk képernyőn automatikusan összecsukja a jobb oldali `.Toc`-ot és egyetlen oszlopra vált
- `.DocGrid.NoSide`: bal oldali navigáció nélküli kétoszlopos elrendezés
- `.DocGrid.NoToc`: jobb oldali tartalomjegyzék hiányában felszabadítja a jobb oszlopot, lehetővé téve, hogy a fő tartalomterület kihasználja a megmaradt szélességet (kombinálható a `.WideSide` és a `.NoSide` osztályokkal)
- `.DocGrid.WideSide`: kiszélesíti a bal oldali sávot (`--w-side-wide`, ideális idővonalas kártyás tartalomjegyzékhez), `860px` alatt egyetlen oszlopra csukódik
- `.Col2`: két egyenlő szélességű oszlopú konténer (`.Col` al-oszlopokkal használva); `900px` alatt egyoszlopos elrendezéssé alakul
