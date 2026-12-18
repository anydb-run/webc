# Vedeliku klaasi ühtne nupusüsteem

`Lg` disainitokenitel põhinev süsteem pakub ühtseid standardeid tavanuppudele, peamistele toimenuuppudele, hoiatusnuppudele, ümmargustele tööriistanuppudele ja rida sisalduvatele ikoonnuppudele.

## Kasutusnäide

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stiiliklasside kirjeldus

- `.Btn`: tavaline klaasist kapselnupp, mis toetab modifikaatoreid `.Main` (peamine sinine), `.Err` (hoiatuspunane) ja `.Pill` (ümar vedeliku klaasist pill)
- `.BtnC`: `44x44px` ümmargune hõljuv tööriistanupp, mis toetab `.Sm` (`28x28px` kompaktne väike ümmargune nupp) ja sisaldab sisseehitatud `.Ico` ikoonikohta
- `.BtnP`：jaotab `.BtnC`-ga sama klaaskapsli alusel oleva tekstipillknopka komplekti (`44px` kõrgune, laiusega kohanev), `.A` tähistab praegust elementi (sissevajutatud varju)
- `.BtnIco`: `32x32px` rida sisalduv ikoonnupp (automaatne kokkusurumise ennetamine)
