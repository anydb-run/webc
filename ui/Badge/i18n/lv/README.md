# Skaitītāja nozīmīšu un stāvokļa kapsulu stili

Tīra stila stikla mikro tablešu nozīmīte (`.Badge`), kas koplieto stikla virsmu (`--bg-ctl`), matu biezuma apmales un maigus ēnas efektus ar `.BtnC`/`.BtnP`; pēc noklusējuma izmanto vienāda platuma ciparu rakstību un ietver standarta, galvenās krāsas, veiksmes un brīdinājuma semantiskās variācijas.

## Pievienošanas galvenie punkti

Pēc stilu importēšanas vienkārši pievienojiet `Badge` skaitītāja mezglam. Atjauninot skaitli, tieši mainiet tekstu, pārslēdzot stāvokli nomainiet šādas klases kā `Ok`, `Err` u.c., inicializācija vai prenumerācija nav nepieciešama. Izmantojot krāsas stāvokļa attēlošanai, vienlaikus saglabājiet arī tekstuālo norādi.

## Lietošanas piemēri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stilu klašu apraksts

- `.Badge`: pamata stikla skaitītāja tablete (`20px` augsta), kurā iespējota vienāda platuma ciparu rakstība `tabular-nums`
- `.Badge.Main`: galvenās krāsas apmales teksta nozīmīte
- `.Badge.Ok`: zaļas apmales teksta nozīmīte
- `.Badge.Err`: sarkanas apmales teksta nozīmīte
