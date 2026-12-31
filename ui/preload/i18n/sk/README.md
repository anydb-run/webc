# Prednačítavanie modulov

`preload(loader)` vráti `[load, peek]`. Pri prvom volaní `load()` sa začne načítanie, súbežné volania pre rovnaký modul zdieľajú jeden Promise. Po zlyhaní sa pri nasledujúcom volaní modul načíta znova. `peek()` synchronicky vráti už načítaný modul, ak ešte nie je dokončený, vráti `undefined`.

`onIntent(button, load)` prednačíta modul pri vstupe kurzora, stlačení alebo zameraní klávesnicou a vráti funkciu na odhlásenie odpočúvania. Odporúča sa prednačítať iba modul, požiadanie o obchodné údaje odložiť až na kliknutie používateľa a na zobrazenie čakania a opätovného pokusu použiť `lazyView` alebo `lazyDialog`.

## Parametre a exporty

- `loadCached(loader)` vracia funkciu na načítanie. Pri prvom volaní a pri súbežných volaniach sa používa rovnaký objekt Promise. Po úspešnom načítaní sa synchronicky vráti uložená hodnota; v prípade zlyhania možno operáciu zopakovať. Je vhodné pre scenáre, v ktorých je potrebné synchronicky namontovať už načítanú komponentu.
- `loadOnce(loader)` vráti iba funkciu na načítanie a hodí sa pre tlačidlá a vyskakovacie okná, pri ktorých nie je potrebné synchronicky čítať výsledok. Súbežné volania zdieľajú ten istý Promise, po zlyhaní možno opätovný pokus.
- `preload(loader)`: `loader()` vráti Promise alebo výsledok importu modulu, ktorý možno očakávať. `load()` vráti zdieľaný Promise na načítanie, pri zlyhaní sa vyrovnávacia pamäť vymaže, aby bolo možné opätovný pokus, a `peek()` vráti dokončený modul.
- `onIntent(el, load)`: odpočuje udalosti `pointerenter`, `pointerdown` a `focus` prvku `el` a pri ich spustení zavolá `load()`, vráti funkciu na odhlásenie odpočúvania. Pri spustení udalosti sa chyby načítania ignorujú; pri skutočnom načítaní možno `load()` zavolať znova a chybu spracovať.
