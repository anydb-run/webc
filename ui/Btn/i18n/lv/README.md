# Šķidra stikla vienotā pogu sistēma

Balstoties uz `Lg` dizaina žetoniem, nodrošina vienotas specifikācijas parastās pogas, galvenās darbības pogas, brīdinājuma pogas, apaļās rīku pogas un rindas ikonu pogas.

## Lietošanas piemēri

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stila klašu apraksts

- `.Btn`: parastā stikla kapsulas poga, atbalsta modifikatorus `.Main` (galvenais zilais), `.Err` (brīdinājuma sarkanais) un `.Pill` (apaļas šķidra stikla tabletes)
- `.BtnC`: apaļā peldošā rīku poga izmērā `44x44px`, atbalsta `.Sm` (kompakto mazo apaļo pogu izmērā `28x28px`), ar iebūvētu `.Ico` ikonas vietu
- `.BtnP`：kopā ar `.BtnC` izmanto vienu un to pašu stikla kapsulas pamatnes teksta pildspalvu pogu sistēmu (`44px` augstums, platums pielāgojas automātiski); `.A` apzīmē pašreizējo elementu (iekšēja ēna)
- `.BtnIco`: rindas ikonu poga izmērā `32x32px` (automātiska aizsardzība pret saspiešanu)
