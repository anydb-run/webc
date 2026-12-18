# Dokumentu erantzuleen eta orrialdeen lerrokatze-diseinuen hezurdura

Estilo hutseko sare erantzulea; `Lg` diseinu-tokenak berrerabiliz, `.PageW`-k gehieneko zabalera eta lerrokatze-kanpandarea eskaintzen ditu, baita hiru zutabeko dokumentuak (`.DocGrid`) eta bi zutabeko erakusketak (`.Col2`) antolatzeko arauak ere.

## Erabilera-adibideak

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Estilo-klasen azalpena

- `.PageW`k `--w-max` (lehenetsita `1360px`) eta `--pad-x` berrerabiltzen ditu, eta `.Nav`ekin ezkerrean eta eskuinean pixelez pixel lerrokatuta mantentzen da (alboko barrak eta antzeko edukiek ez dute marjina negatibo bidezko konpentsaziorik gehiago behar)
- `.DocGrid`: hiru zutabek `.PageW` osoa betetzen dute (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); pantaila estuetan, eskuineko `.Toc` automatikoki tolestu eta zutabe bakarrera biltzen da.
- `.DocGrid.NoSide`: ezkerreko nabigaziorik ez dagoenean bi zutabe antolamendua
- `.DocGrid.NoToc`: eskuineko edukiontzirik ez dagoenean, eskuineko zutabea askatzen du, edukia zabalera geratzen dena erabil dezan (`.WideSide` eta `.NoSide`-ekin konbinatzeko aukera ematen du).
- `.DocGrid.WideSide`: ezkerreko zutabea zabaldu egiten du (`--w-side-wide`, denbora-lerroko txartelen edukiontzirako egokia); `860px`-tik behera, zutabe bakarrera biltzen da.
- `.Col2`: zutabe zabalera berdinetako bi zutabe edukiontzi bat (`.Col` azpi-zutabeekin batera erabiltzeko); `900px`-tik behera, zutabe bakarrera biltzen da
