# Šķidra stikla vienotā pogu sistēma

Balstoties uz `Lg` dizaina žetoniem, nodrošina vienotas specifikācijas parastās pogas, galvenās darbības pogas, brīdinājuma pogas, apaļās rīku pogas un rindas ikonu pogas.

## Pievienošanas pamatpunkti

Komponenta ienāskatā importējiet `./ui/Btn/_.js`. Pogu notikumus piesaista izsaukējs. Kad tiek nosūtīts pieprasījums, iestatiet `button.disabled = true`, pēc pabeigšanas atjaunojiet atbilstoši biznesa stāvoklim. Ja verifikācijas koda atpakaļskaitīšana joprojām notiek, poga jātur neaktīvā stāvoklī. Ikonas pogām jābūt lasāmam apzīmējumam.

## Lietošanas piemēri

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stila klašu apraksts

- `.Btn`: parastā stikla kapsulas poga, atbalsta modifikatorus `.Main` (galvenais zilais), `.Err` (brīdinājuma sarkanais) un `.Pill` (apaļas šķidra stikla tabletes)
- ``.Btn.Add`` pirms teksta parāda pluszīmi, kuras krāsa mainās atbilstoši teksta krāsai; gan uzvedes, gan nospiešanas laikā tā paliek redzama. To var kombinēt ar ``.Main`` un ``.LgBtn``.
- ``.Btn.Multiline``: garš teksts tiek automātiski pārnests uz nākamo rindu, poga palielinās atbilstoši saturam, piemērota blakus novietotām darbībām šaurā ekrānā.
- `.BtnC`: apaļā peldošā rīku poga izmērā `44x44px`, atbalsta `.Sm` (kompakto mazo apaļo pogu izmērā `28x28px`), ar iebūvētu `.Ico` ikonas vietu
- `.BtnP`：kopā ar `.BtnC` izmanto vienu un to pašu stikla kapsulas pamatnes teksta pildspalvu pogu sistēmu (`44px` augstums, platums pielāgojas automātiski); `.A` apzīmē pašreizējo elementu (iekšēja ēna)
- `.BtnIco`: rindas ikonu poga izmērā `32x32px` (automātiska aizsardzība pret saspiešanu)
