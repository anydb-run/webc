# Reszponzív dokumentum- és oldaligazítási elrendezési váz

Tiszta stílusú reszponzív rácsrendszer, amely az `Lg` elrendezési tokenek újrahasznosításával definiálja a `.PageW` maximális szélességű igazítókeret, a háromoszlopos dokumentum- (`.DocGrid`) és a kétoszlopos bemutató- (`.Col2`) elrendezési szabályokat.

## Beépítési tudnivalók

Az oldal belépési pontján importálja a stílusokat, majd helyezze el a meglévő csomópontokat a bal oldali panel, a törzs és a tartalomjegyzék sorrendjében. Ha nincs tartalomjegyzék, adja hozzá a `NoToc` osztályt a tartályhoz; ha nincs oldalsáv, adja hozzá a `NoSide` osztályt. A töréspontok váltását a CSS kezeli, ezért az oldalon nem kell ablakméret-figyelőt regisztrálni.

## Használati példák

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stílusosztályok ismertetője

- `.PageW`: Újrahasználja a `--w-max` (alapértelmezés szerint `1360px`) és a `--pad-x` értékeit, így balra és jobbra pixelre pontosan igazodik a `.Nav` elemhez (az oldalsávhoz és egyéb tartalmakhoz már nem szükséges negatív margóval kompenzálni).
- A `.DocGrid` a törzsnek a két oldalsáv közötti fennmaradó szélességet adja. Az oldalsáv maximális szélessége `236px`, a tartalomjegyzéké `216px`; ezek szélességét továbbá a tartály szélességének `34%`, illetve `24%` értékére korlátozza. Ha a megjelenítőablak szélessége nem haladja meg az `1100px` értéket, a jobb oldali `.Toc` elrejtődik; ha nem haladja meg a `760px` értéket, az elrendezés egysávosra vált.
- `.DocGrid.NoSide`: bal oldali navigáció nélküli kétoszlopos elrendezés
- `.DocGrid.NoToc`: jobb oldali tartalomjegyzék hiányában felszabadítja a jobb oszlopot, lehetővé téve, hogy a fő tartalomterület kihasználja a megmaradt szélességet (kombinálható a `.WideSide` és a `.NoSide` osztályokkal)
- A `.DocGrid.WideSide` az oldalsáv maximális szélességét `252px` értékre emeli, ami idővonal-kártyákhoz megfelelő. Ha a megjelenítőablak szélessége nem haladja meg az `1180px` értéket, a tartalomjegyzék elrejtődik; ha nem haladja meg a `860px` értéket, az elrendezés egysávosra vált.
- A `.Col2` Flex segítségével egyenlő szélességűvé teszi a két `.Col` aloszlopot. Ha a megjelenítőablak szélessége nem haladja meg a `900px` értéket, a két oszlop egymás alatt helyezkedik el.
