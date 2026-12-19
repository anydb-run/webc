# Vedeliku klaasi ühtne nupusüsteem

`Lg` disainitokenitel põhinev süsteem pakub ühtseid standardeid tavanuppudele, peamistele toimenuuppudele, hoiatusnuppudele, ümmargustele tööriistanuppudele ja rida sisalduvatele ikoonnuppudele.

## Ühenduspunktid

Komponendi sissepääsu kohas impordi `./ui/Btn/_.js`. Nupusündmused seob sidestaja. Päringu saatmisel seadistage `button.disabled = true` ja lõpus taastage vastavalt äristatusele. Kui kontrollkoodi tagasiloendaja töötab, peab nupp jääma keelatuks. Ikon-nupud peavad olema varustatud loetava sildiga.

## Kasutusnäide

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Stiiliklasside kirjeldus

- `.Btn`: tavaline klaasist kapselnupp, mis toetab modifikaatoreid `.Main` (peamine sinine), `.Err` (hoiatuspunane) ja `.Pill` (ümar vedeliku klaasist pill)
- `.Btn.Add` kuvab teksti ees plussmärgi, mille värv muutub koos teksti värviga; hooverdamisel ja vajutamisel jääb see nähtavaks. Seda saab kombineerida `.Main` ja `.LgBtn` ga.
- `.Btn.Multiline`: pikk tekst murdub automaatselt uuele reale ja nupp suureneb sisu järgi. Sobib kitsa ekraani kõrval paiknevateks toiminguteks.
- `.BtnC`: `44x44px` ümmargune hõljuv tööriistanupp, mis toetab `.Sm` (`28x28px` kompaktne väike ümmargune nupp) ja sisaldab sisseehitatud `.Ico` ikoonikohta
- `.BtnP`：jaotab `.BtnC`-ga sama klaaskapsli alusel oleva tekstipillknopka komplekti (`44px` kõrgune, laiusega kohanev), `.A` tähistab praegust elementi (sissevajutatud varju)
- `.BtnIco`: `32x32px` rida sisalduv ikoonnupp (automaatne kokkusurumise ennetamine)
