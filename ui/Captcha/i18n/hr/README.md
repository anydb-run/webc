# Verifikacijski kod za let kroz maglu

Pogledajte narančastu dinamičnu legendu na kartici s bijelom pozadinom. Povucite zrakoplov ispod da ga usmjerite na letjelicu s istim uzorkom, zatim pritisnite i držite za pucanje. Neprekidno pogađanje iste letjelice tijekom 300 milisekundi oduzima jednu crtu. Puštanjem, pomakom ili promjenom cilja nedovršeni dio trake zdravlja se vraća. Pri drugom oduzimanju letjelica će nasumično zamijeniti mjesto s jednom od preostale četiri letjelice. Prateći svijetlu ivicu ponovno usmjerite na izvorni uzorak – oduzimanjem četiri crte cilja se uništi. Svaka runda traje 25 sekundi. Traka odzračivanja prelazi iz zelene u žutu, a u posljednjih 5 sekundi postaje crvena i lagano treperi. Nakon pogađanja pogrešnog cilja, neuspješne provjere ili isteka vremena kartica s bijelom pozadinom prikazuje „Provjera nije uspjela". Tek klikom na „Ovdje za novu rundu" ponovno se povlači zadatak.

- Na zaslonu s dodirnim upravljanjem mogu se istovremeno ciljati i pucati pomoću dva prsta. Na desktop verziji povucite zrakoplov mišem, a pucajte pritiskom i držanjem tipke F ili gumba za pucanje.
- Ako povlačenje zadatka, dekodiranje legende ili pričekavanje slanja traje dulje od 8 sekundi, trenutačna operacija se prekida. Tek klikom na Pokušaj ponovno ponovno se povlači zadatak. Već poslane operacije ne šalju se automatski ponovno.
- Gubitak fokusa zaustavlja uzorkovanje i crtanje. Dok se čeka aktivacija prozora prikazuje se gumb za pokretanje; nakon ponovnog usmjeravanja fokusa proces se automatski nastavlja. Odzračivanje se nastavlja – ako je vrijeme isteklo, povratak na stranicu ostaje na stranici za ponovni pokušaj.
- Narančasta strelica ukazuje na dvodimenzionalnu SVG legendu. Trodimenzionalni čestični uzorak unutar letjelice započinje od nasumičnog kuta, rotira puni krug oko okomite osi i prikazuje se u petlji. Igra se renderira putem [Captcha3d](../Captcha3d); pri promjeni jezika zadržava se trenutačni zadatak, položaj ciljanja i napredak.

## Integracija

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` vraća `[id, hint, field]`. ID zadatka iznosi 16 bajtova, ilustracija je SVG Blob, a podaci igre Uint8Array.
- `submit(id, commands, trace, signal)` vraća `[PASS]` ili `[RETRY]`. Neuspješan odgovor ne uključuje novi zadatak. Mrežne greške se izravno bacaju.
- `commands` sadrži po jedan bajt svakih 50 milisekundi. Putanja je `[vrsta unosa, trajanje u ms, uzorci]`, a svaki uzorak sadrži vrijeme u ms od slanja, relativne koordinate X i Y u odnosu na platno te oznaku prekida. Tijekom trajanja trenutačnog zadatka bilježi se pokazivač na cijeloj stranici, uz pohranu najviše 63 uzoraka. Ako se ne primi događaj kretanja, popis uzoraka ostaje prazan.
- Pozivom `unmount()` brišu se posmatrani događaji, animacije, adresa ilustracije i nedovršeni zahtjevi. Zatvaranje skočnog prozora vraća false, a uspješno prolazak vraća true.

U lokalnoj demonstraciji Wasm se poziva unutar Workera, što je prikladno za isprobavanje upravljanja. Za provjeru na poslužitelju potrebno je upotrijebiti [Captcha.api](../Captcha.api).
