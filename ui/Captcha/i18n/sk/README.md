# Nebulárna letová CAPTCHA

Pozrite si oranovú dynamickú legendu na bielej karte. Ťahaním lietadla v dolnej časti naciľte na UFO s rovnakým vzorom; podržaním sa strieláte. Neustále trífanie toho istého UFO počas 300 ms odpočíta jedno políčko. Po pustení, odsunutí alebo zmene cieľa sa neodpočítaná časť ukazovateľa HP vráti. Pri druhom odpočítaní sa UFO náhodne vymení pozíciu s jedným z ďalších štyroch. Sledujte žiarivý okraj a naciľte znova na pôvodný vzor – keď doplníte všetky štyri políčka, cieľ zničíte. Každé kolo trvá 25 s. Odpočítacia lišta prechádza zo zelenej na žltú; v posledných 5 s sa zmení na červenú a jemne bliká. Po zničení nesprávneho cieľa, zlyhaní overenia alebo vypršaní času sa na bielej karte zobrazí „Overenie zlyhalo". Novú úlohu získate až po kliknutí na „Kliknite sem pre ďalšie kolo".

- Na dotykových zariadeniach môžete dvomi prstami súčasne naciľovať a strielovať. Na počítači ťahajte lietadlo myšou; strielujte podržaním klávesy F alebo tlačidla strely.
- Ak získanie úlohy, dešifrovanie legendy alebo čakanie na odoslanie presiahne 8 s, aktuálna operácia sa preruší. Novú úlohu získate až kliknutím na opak. Ukončené operácie sa neodosielajú opäť automaticky.
- Po strate zamerania okna sa zastaví vzorkovanie aj kreslenie. Pri čakani na aktiváciu okna sa zobrazí spúšťacie tlačivo; po opätovnom zameraní sa automaticky pokračuje. Odpočítavanie pokračuje – ak už vypršal čas, po návrate na stránku zostanete na stránke s opakovaním.
- Oranová šípka smeruje na 2D SVG legendu. 3D časticový vzor vo vnútri UFO startuje zo náhodného uhla, rotuje o celý obrat okolo zvislej osi a opakuje sa v slučke. Hru vykresľuje [Captcha3d](../Captcha3d); pri prechode jazykom sa zachová aktuálna úloha, pozícia nacielenia a priebeh.

## Napojenie

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` vráti `[id, hint, field]`. ID úlohy má 16 bajtov, legenda je SVG Blob a herné dáta sú Uint8Array.
- `submit(id, commands, trace, signal)` vráti `[PASS]` alebo `[RETRY]`. Neúspešná odpoveď neobsahuje novú úlohu. Sieťové výnimky sa vyhodia priamo.
- `commands` – jeden bajt každých 50 ms. Trajektória má formát `[typ vstupu, trvanie v ms, vzorky]`; každý bod obsahuje milisekundy od odoslania, súradnice X a Y relatívne k plátnu a označenie prerušenia. Ukazovák sa zapisuje na celej stránke len počas aktuálnej úlohy, maximálne 63 bodov. Ak sa nezoberie žiadna pohybová udalosť, stĺpec bodov je prázdny.
- Volaním `unmount()` sa odhlásia pozorovatelia, animácie, adresa legendy a nedokončené požiadavky. Zavretie okna vráti false, pri prekonaní vráti true.

Lokálne demonštrácie volajú Wasm vo Workeri a slúžia na vyskúšanie ovládania. Ak je potrebné overenie na serveri, použite [Captcha.api](../Captcha.api).
