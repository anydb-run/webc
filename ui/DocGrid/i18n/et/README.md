# Reaktiivse dokumendi ja lehekülje joondatud paigutuse skelett

Puhtalt stiilipõhine reaktiivne ruudustik, mis taaskasutab `Lg` paigutuse märkepunkte ning pakub `.PageW` maksimaalse laiusega joondusraami, kolmesambalise dokumendi (`.DocGrid`) ja kahesambalise esitluse (`.Col2`) paigutuseeskirju.

## Kasutusnäide

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stiiliklasside kirjeldus

- `.PageW`：kasutab uuesti `--w-max` (vaikeväärtus `1360px`) ja `--pad-x` ning hoiab `.Nav`-iga vasakul ja paremal pikslipõhise joonduse (külgriba jms sisu jaoks pole enam vaja negatiivse marginaaliga kompenseerida)
- `.DocGrid`: kolm sambat täidavad `.PageW` laiuse (`--w-side` + `minmax(0, 1fr)` + `--w-toc`); kitsal ekraanil tõmmatakse parempoolne `.Toc` automaatselt kokku ja paigutus muutub ühesambaliseks
- `.DocGrid.NoSide`: kahesambaline paigutus vasakpoolse navigeerimise puudumisel
- `.DocGrid.NoToc`: parempoolse sisukorra puudumisel vabastatakse parem veerg, võimaldades põhitekstialal kasutada ülejäänud laiust (toetab kombinatsioone `.WideSide`-ga ja `.NoSide`-ga)
- `.DocGrid.WideSide`: laiendab vasakut sambat (`--w-side-wide`, sobib ajajoonekaartide sisukorraks); alla `860px` laiuse ekraanil tõmmatakse see kokku ühesambaliseks
- `.Col2`: kahesambaline võrdse laiusega jaotuskonteiner (kasutatakse koos alamveergudega `.Col`); alla `900px` tõmmatakse paigutus kokku ühesambaliseks
