# Reaktiivse dokumendi ja lehekülje joondatud paigutuse skelett

Puhtalt stiilipõhine reaktiivne ruudustik, mis taaskasutab `Lg` paigutuse märkepunkte ning pakub `.PageW` maksimaalse laiusega joondusraami, kolmesambalise dokumendi (`.DocGrid`) ja kahesambalise esitluse (`.Col2`) paigutuseeskirju.

## Ühendamise põhipunktid

Importi stiilid lehe sissepääsukohas ning paiguta olemasolevad sõlmed järjekorras: vasakpoolne riba, põhitekst, sisukord. Kui sisukorda pole, lisa konteinerile `NoToc`; kui vasakpoolset riba pole, lisa `NoSide`. Murrukohtade vahetamist käsitleb CSS, mistõttu pole lehel vaja akna suuruse muutumise jälgijat registreerida.

## Kasutusnäide

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Stiiliklasside kirjeldus

- `.PageW`：kasutab uuesti `--w-max` (vaikeväärtus `1360px`) ja `--pad-x` ning hoiab `.Nav`-iga vasakul ja paremal pikslipõhise joonduse (külgriba jms sisu jaoks pole enam vaja negatiivse marginaaliga kompenseerida)
- `.DocGrid` paneb põhiteksti hõivama külgribade vahelise ülejäänud laiuse. Külgriba maksimaalne laius on `236px`, sisukorra oma `216px`; need on vastavalt piiratud konteineri laiuse `34%` ja `24%` piiresse. Kui vaateakna laius ei ületa `1100px`, peidetakse parempoolne `.Toc`; kui laius ei ületa `760px`, tõmmatakse kokku üheks veeruks.
- `.DocGrid.NoSide`: kahesambaline paigutus vasakpoolse navigeerimise puudumisel
- `.DocGrid.NoToc`: parempoolse sisukorra puudumisel vabastatakse parem veerg, võimaldades põhitekstialal kasutada ülejäänud laiust (toetab kombinatsioone `.WideSide`-ga ja `.NoSide`-ga)
- `.DocGrid.WideSide` suurendab vasakpoolse riba maksimaalse laiuse `252px`-ni, mis sobib ajajoonekaartide jaoks. Kui vaateakna laius ei ületa `1180px`, peidetakse sisukord; kui laius ei ületa `860px`, tõmmatakse kokku üheks veeruks.
- `.Col2` kasutab Flexi, et kaks `.Col`-alamsammast oleksid võrdse laiusega. Kui vaateakna laius ei ületa `900px`, asetatakse mõlemad veerud üksteise alla.
