# Skaitītāja nozīmīšu un stāvokļa kapsulu stili

Tīri stilistiska puscaurspīdīga stikla miniatūra tabletes formas emblēma (`.Badge`), apvienojot pasteļkrāsas fonu, smalku kontūru un nelielu augšējo izgaismojumu, pēc noklusējuma izmanto `11px` vienplatuma ciparu izkārtojumu un iebūvēti pieci semantiskie varianti: parastais, galvenās krāsas, veiksmīgais, brīdinājuma un kļūdas.

## Pievienošanas galvenie punkti

Pēc stilu importēšanas vienkārši pievienojiet `Badge` skaitītāja mezglam. Atjauninot skaitli, tieši mainiet tekstu, pārslēdzot stāvokli nomainiet šādas klases kā `Ok`, `Err` u.c., inicializācija vai prenumerācija nav nepieciešama. Izmantojot krāsas stāvokļa attēlošanai, vienlaikus saglabājiet arī tekstuālo norādi.

## Lietošanas piemēri

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stilu klašu apraksts

- `.Badge`: pamata stikla skaitīšanas tabletes zīmīte (`20px` augsta, `11px` burtu izmērs), iespējoti `tabular-nums` vienplatuma cipari
- `.Badge.Main`: zīmīte ar galvenās krāsas pasteļkrāsas fonu un kontūru
- `.Badge.Ok`: zīmīte ar zaļu pasteļkrāsas fonu un kontūru
- `.Badge.Warn`: zīmīte ar dzintara krāsas pasteļkrāsas fonu un kontūru
- `.Badge.Err`: zīmīte ar sarkanu pasteļkrāsas fonu un kontūru
