# Skaitītāja nozīmīšu un stāvokļa kapsulu stili

Tīra stila stikla mikro tablešu nozīmīte (`.Badge`), kas koplieto stikla virsmu (`--bg-ctl`), matu biezuma apmales un maigus ēnas efektus ar `.BtnC`/`.BtnP`; pēc noklusējuma izmanto vienāda platuma ciparu rakstību un ietver standarta, galvenās krāsas, veiksmes un brīdinājuma semantiskās variācijas.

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
