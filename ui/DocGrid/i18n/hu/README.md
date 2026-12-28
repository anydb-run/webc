# Reszponzív dokumentum- és oldaligazítási elrendezési váz

Tiszta stílusú reszponzív rácsrendszer, amely az `Lg` elrendezési tokenek újrahasznosításával definiálja a `.PageW` maximális szélességű igazítókeret, a háromoszlopos dokumentum- (`.DocGrid`) és a kétoszlopos bemutató- (`.Col2`) elrendezési szabályokat.

## Beillesztési kulcspontok

Az oldal belépési pontján importálja a stílusokat, majd helyezze el a meglévő csomópontokat a bal oldali sáv, a törzs és a tartalomjegyzék sorrendjében. Ha nincs tartalomjegyzék, adja hozzá a `NoToc` osztályt a tartályhoz; ha nincs oldalsáv, adja hozzá a `NoSide` osztályt. A töréspontok váltását a CSS kezeli, ezért az oldalon nem kell ablakméret-figyelőt regisztrálni.

## Használati példák

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stílusosztályok ismertetője

- `.PageW`: Újrahasználja a `--w-max` (alapértelmezés szerint `1360px`) és a `--pad-x` értékeit, így balra és jobbra pixelre pontosan igazodik a `.Nav` elemhez (az oldalsávhoz és egyéb tartalmakhoz már nem szükséges negatív margóval kompenzálni).
- `.DocGrid` biztosítja, hogy a főtartalom az oldalsávok közötti maradék szélességet foglalja el. Az oldalsáv maximális szélessége `236px`, a tartalomjegyzéké `216px`; ezeket a konténer szélességének `34%`-ára és `24%`-ára korlátozzák. Ha a nézetpárítás szélessége nem haladja meg a `1100px`-t, a jobb oldali `.Toc` rejtve van; ha nem haladja meg a `760px`-t, az elrendezés egyetlen oszlopú nézetbe vált.
- `.DocGrid.NoSide`: bal oldali navigáció nélküli kétoszlopos elrendezés
- `.DocGrid.NoToc`: jobb oldali tartalomjegyzék hiányában felszabadítja a jobb oszlopot, lehetővé téve, hogy a fő tartalomterület kihasználja a megmaradt szélességet (kombinálható a `.WideSide` és a `.NoSide` osztályokkal)
- `.DocGrid.WideSide` az oldalsáv maximális szélességét `252px`-re emeli, így jól illik idővonal-kártyákhoz. Ha a nézetpárítás szélessége nem haladja meg a `1180px`-t, a tartalomjegyzék rejtve van; ha nem haladja meg a `860px`-t, az elrendezés egyetlen oszlopú nézetbe vált.
- `.Col2` Flex elrendezéssel biztosítja, hogy a két `.Col` alaoszlop egyenlő szélességű legyen. Ha a nézetpárítás szélessége nem haladja meg a `900px`-t, a két oszlop egymás alá rendeződik.
