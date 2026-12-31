# Svarvirk beinagrind fyrir jafnaðar skjöl og síður

Svarvirkt netgripkerfi í hreinu stíl, endurnýtir `Lg`-layout-merki til að veita `.PageW` hámarksbreidd jöfnun ytri ramma, þriggja dálka skjöl (`.DocGrid`) og tví dálka sýningu (`.Col2`) layout reglur.

## Aðgangsaðferðir

Fluttið inn snið á inngangssíðunni og setjið fyrirliggjandi hnúta í þessari röð: vinstri dálkur, aðalefni, efnisyfirlit. Ef efnisyfirlit vantar, bætið `NoToc` við innihaldsboxinu; ef hliðardálkur vantar, bætið `NoSide` við. CSS sér um skiptingu á skjástærðum og engin þörf er á að skrá hlustun á stærð gluggans á síðunni.

## Notkunardæmi

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Lýsing á stílflokkum

- `.PageW`：endurnota `--w-max` (sjálfgefið `1360px`) og `--pad-x` og tryggja að hún sé nákvæmlega stillt í jafnvægi við `.Nav` að vinstra og hægri (ekki þarf lengur að bæta við neikvæðum útjaðri fyrir hliðarstikur og annað innihald)
- `.DocGrid` lætir aðalefnið taka upp alla lausa breiddina milli hliðardálkanna. Hámarksbreidd hliðardálsins er `236px` og hámarksbreidd efnisyfirlitsins `216px`, en þeir eru jafnframt takmarkaðir við `34%` annars vegar og `24%` hins af breidd innihaldsboxsins. Þegar skjábreiddin er ekki meiri en `1100px` er hægri `.Toc` falið og þegar hún er ekki meiri en `760px` er stillingunni breytt í einn dálk.
- `.DocGrid.NoSide`: Tveggja dálka uppsetning án vinstri leiðsagnar.
- `.DocGrid.NoToc`: Þegar enginn hægri efnisýfirlit er til staðar er hægri dálkurinn leystur laus, leyfir að aðalefnið nýti afganginn af breiddinni (samhæft með `.WideSide` og `.NoSide`)
- `.DocGrid.WideSide` eykur hámarksbreidd hliðardálsins í `252px`, sem hentar fyrir tímalínukort. Þegar skjábreiddin er ekki meiri en `1180px` er efnisyfirlitið falið og þegar hún er ekki meiri en `860px` er stillingunni breytt í einn dálk.
- `.Col2` notar Flex til að láta tvo undirdálka af gerðinni `.Col` vera jafnbreidda. Þegar skjábreiddin er ekki meiri en `900px` eru dálkarnir raðaðir ofan á annan.
