# Dokumentu erantzuleen eta orrialdeen lerrokatze-diseinuen hezurdura

Estilo hutseko sare erantzulea; `Lg` diseinu-tokenak berrerabiliz, `.PageW`-k gehieneko zabalera eta lerrokatze-kanpandarea eskaintzen ditu, baita hiru zutabeko dokumentuak (`.DocGrid`) eta bi zutabeko erakusketak (`.Col2`) antolatzeko arauak ere.

## Sarbidearen oinarrizko puntuak

Importatu estiloak orriaren sarreran, eta jarri dauden nodoak honako ordenan: ezkerreko alboko barra, testu nagusia, edukitaula. Edukitaulik ez badago, gehitu `NoToc` edukiontzari; alboko barrak ez badago, gehitu `NoSide`. Puntu-iraupenak CSSk kudeatzen ditu; orriak ez du leihoaren tamainaren entzule orokorrik erregistratu behar.

## Erabilera-adibideak

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Estilo-klasen azalpena

- `.PageW`k `--w-max` (lehenetsita `1360px`) eta `--pad-x` berrerabiltzen ditu, eta `.Nav`ekin ezkerrean eta eskuinean pixelez pixel lerrokatuta mantentzen da (alboko barrak eta antzeko edukiek ez dute marjina negatibo bidezko konpentsaziorik gehiago behar)
- `.DocGrid`-ek testu nagusiari alboko bi barren artean geratzen den zabalera ematen dio. Alboko barraren gehieneko zabalera `236px` da, edukitaularenak `216px`, eta, hurrenez hurren, edukiontzaren zabalera osoaren `34%` eta `24%` baino ez gehiago izan daitezke. Ikus-eremuaren zabalera `1100px` baino txikiagoa edo berdina denean, ezkutu eskuineko `.Toc`a; `760px` baino txikiagoa edo berdina denean, zutabe bakarrera trinkotu.
- `.DocGrid.NoSide`: ezkerreko nabigaziorik ez dagoenean bi zutabe antolamendua
- `.DocGrid.NoToc`: eskuineko edukiontzirik ez dagoenean, eskuineko zutabea askatzen du, edukia zabalera geratzen dena erabil dezan (`.WideSide` eta `.NoSide`-ekin konbinatzeko aukera ematen du).
- `.DocGrid.WideSide`-k alboko barraren gehieneko zabalera `252px`-ra igo egiten du, kronologia-txartelak erabiltzeko egokia. Ikus-eremuaren zabalera `1180px` baino txikiagoa edo berdina denean, ezkutu edukitaula; `860px` baino txikiagoa edo berdina denean, zutabe bakarrera trinkotu.
- `.Col2`-k Flex erabiltzen du bi `.Col` azpi-zutabe zabalera berekoak izan daitezen. Ikus-eremuaren zabalera `900px` baino txikiagoa edo berdina denean, bi zutabeak bata bestearen gainean antolatzen dira.
