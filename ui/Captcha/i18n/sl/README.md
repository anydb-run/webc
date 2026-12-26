# Verifikacijska koda za letenje v nebulozi

Opazujte oranžno animirano legendo na kartici z belim ozadjem. Povlecite letalo spodaj in ga usmerite v kroženje s podobnim vzorcem; držite za streljanje. Neprekinjeno zadetja iste kroženja polnih 300 milisekund odšteje eno celico. Ko spustite, odmaknete ali zamenjate cilj, del zdravstvene vrstice, ki še ni bil odštet, se vrne. Ob drugem odštejanju kroženje naključno izbere eno od preostalih štirih in zamenja položaj. Sledite osvetljenemu robu, znova usmerite v izvirni vzorec in odštejte vse štiri celice, da ga uničite. Vsaka runda traja 25 sekund. Povratna vrstica preide iz zelene v rumeno, zadnjih 5 sekund pa postane rdeča in rahlo utripa. Po uničenju napačnega cilja, neuspešni preverbi ali poteku roka kartica z belim ozadjem prikaže »Preverba ni uspela«. Kliknite »Tukaj za novo rundo«, da se ponovno pridobi naloga.

- Na zaslonu z dotikom lahko s prstoma ob istem času usmerjate in streljate. Na namizni različici s miško povlecite letalo; držite tipko F ali gumb za streljanje.
- Če pridobivanje naloge, kodiranje legende ali oddaja čaka več kot 8 sekund, se tekoče delovanje prekliče; ponovno pridobivanje naloge se izvede šele s klikom na ponovni poskus. Že oddane operacije se ne ponovijo samodejno.
- Ob izgubi fokusa se vzorčenje in risanje ustavita. Čakajoč na aktiviranje okna se pokaže gumb za zagon; po ponovnem osredotočenju se samodejno nadaljuje. Povratno štetje se nadaljuje, če pa je rok že potekel, ob vrnitvi na stran ostanejo na strani za ponovni poskus.
- Oranžna puščica kaže na dvodimenzionalno SVG legendo. Tredimenzionalni vzorec delcev v kroženju se začne v naključnem kotu in zavrti eno polno krog okoli navpične osi, pri čemer se ponovno prikazuje v zanki. Igra se izriša prek [Captcha3d](../Captcha3d); ob preklopu jezika se ohrani trenutna naloga, položaj usmerjanja in napredek.

## Vključitev

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` vrne `[id, hint, field]`. Identifikator naloge je dolg 16 bajtov, slika je v obliki SVG Blob, podatki igre pa v obliki Uint8Array.
- `submit(id, commands, trace, signal)` vrne `[PASS]` ali `[RETRY]`. Odziv o neuspehu ne vključuje nove naloge. Omrežne izjemice se oddajo neposredno.
- `commands` vsebuje en bajt na 50 ms. Pot je podana kot `[vrsta vnosa, trajanje v ms, vzorčne točke]`, pri čemer vsaka točka vsebuje čas v milisekundah od oddaje, vodoravni in navpični koordinati, relativni glede na platno, ter oznako prekinitve. Kazalec po vsej strani se beleži izključno med izvajanjem trenutne naloge, pri čemer se shrani največ 63 točk. Če ni prejetega dogodka gibanja, je seznam točk prazen.
- Klic `unmount()` počisti poslušalce, animacije, naslove slik in nedokončane zahtevke. Ob zaprtju pojavnega okna vrne false, ob uspešnem zaključku pa true.

Lokalna demonstracija kliče Wasm v delovnem procesu (Worker) in je primerna za preizkus upravljanja. Za preverjanje na strežniku uporabite [Captcha.api](../Captcha.api).
