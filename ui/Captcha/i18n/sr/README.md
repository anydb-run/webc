# CAPTCHA nebularnog leta

Pogledajte narančastu dinamičku legendu na kartici sa belom pozadinom, povucite avion na donjem delu da nišanicom pogađa letelicu sa istim obrascem i držite za pucanje. Kontinuirano pogađanje iste letelice punih 300 ms oduzima jedno polje. Puštanjem, pomeranjem ili promenom cilja, neiskorišćeni deo trake zdravlja se vraća. Pri drugom oduzimanju, letelica nasumično izabere jednu od preostale četiri letelice i zameni se mestom sa njom. Pratite osvetljeni rub i ponovo nišanicu na originalni obrazac – kad oduzmete sva četiri polja, cilj je uništen. Svaka runda traje 25 sekundi. Traka odračunavanja prelazi iz zelene u žutu, poslednjih 5 sekundi u crvenu i blago treperi. Nakon uništavanja pogrešnog cilja, neuspele provere ili isteka vremena, na kartici sa belom pozadinom se prikazuje "Verifikacija nije uspešna". Tek klikom na "Kliknite ovde za novu rundu" se učitava novi zadatak.

- Na doticnom ekranu možete istovremeno nišanicom ciljati i pucati pomoću dva prsta. Na desktopu povucite avion mišem i držite F ili dugme za pucanje.
- Učitavanje zadatka, dekodiranje legende ili čekanje na slanje duže od 8 sekundi prekida trenutnu operaciju; klikom na ponovno pokretanje učitava se novi zadatak. Već poslate operacije ne šalju se ponovo automatski.
- Gubitkom fokusa prekida se uzorkovanje i crtanje. Dok se čeka aktiviranje prozora, prikazuje se dugme za pokretanje; nakon ponovnog fokusa proces se automatski nastavlja. Odračunavanje vremena teče nadalje – ako je već isteklo, povratak na stranicu vodi na stranicu za ponovno pokretanje.
- Narančasta strelica ukazuje na dvodimenzionalnu SVG legendu. Trodimenzionalni čestični obrazac unutar letelice počinje od nasumičnog ugla i rotira ceo krug oko vertikalne ose u petlji. Igra se renderuje kroz [Captcha3d](../Captcha3d); pri promeni jezika zadržava se trenutni zadatak, pozicija nišanice i napredak.

## Integracija

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` vraća `[id, hint, field]`. ID zadatka je 16 bajtova, legenda je SVG Blob, a podaci igre su Uint8Array.
- `submit(id, commands, trace, signal)` vraća `[PASS]` ili `[RETRY]`. Neuspešan odgovor ne sadrži novi zadatak. Mrežne greške se prosleđuju kao izuzeci.
- `commands` – po jedan bajt na svakih 50 ms. Traja je u formatu `[tip_unosa, trajanje_ms, tačke_uzorka]`; svaka tačka sadrži milisekunde od slanja, horizontalnu i vertikalnu koordinatu u odnosu na platno i oznaku prekida. Pokazivač cele strane beleži se samo tokom aktivnosti ovog zadatka, sa maksimalno 63 tačke. Ako nije primljen ni jedan događaj kretanja, lista tačaka je prazna.
- Pozivom `unmount()` se čiste posmatrači, animacije, adresa legende i nepotpisani zahtevi. Zatvaranje dijalog-a vraća `false`, pri uspehu vraća `true`.

Lokalna demonstracija poziva Wasm u Worker-u, pogodno za probu operacija. Za validaciju na serveru koristite [Captcha.api](../Captcha.api).
