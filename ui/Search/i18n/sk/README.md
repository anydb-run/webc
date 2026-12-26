# Komponenta na vyhľadávanie v globálnom paneli príkazov

Kruhové matné sklenené vyhľadávacie tlačidlo s vyskakovacím panelom filtrovania, podporuje klávesové skratky `/` a `Cmd+K`, automatickú aktualizáciu zdroja vyhľadávacích údajov bez obnovenia stránky pri prepnutí jazyka, výber pomocou šípok nahor a nadol na klávesnici aj adaptívne rozloženie softvérovej klávesnice na mobilných zariadeniach.

## Kľúčové body nasadenia

Otvorením panelu môžete začať písať. Komponent súčasne načíta modul zoznamu hľadania aj dáta. Počas čakania sa zobrazuje `Load`, po zlyhaní môžete znovuskúsiť. Pri výbere výsledku `onPick(item)` prijme celý záznam, navigáciu určuje aplikácia. Ak chcete panel otvoriť iba raz, volajte `searchOpen` a uložte vrátenú funkciu na uzavretie.

## Príklad použitia

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ak dáta pochádzajú zo slovníka komponentu, inicializáciu môžete vykonať priamo v kallbacku slovníka. Pri zmene jazyka opätovo vyvolajte `init`; už otvorený panel obnoví výsledky podľa nového zoznamu a zachová vyhľadávací dotaz.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Pri zatváraní stránky najprv vyvolajte `un_i18n()` na zrušenie externého odberu a potom `unmount()` na uzavretie panelu a uvoľnenie skratiek.

## Parametre a exporty

- Volanie `Search(dom, pop_dom, onPick?)` pripojí vyhľadávacie tlačidlo a klávesovú skratku a vráti `[init, unmount]`. Pomocou `init(sourceGet)` nastavíte alebo vymeníte funkciu na načítavanie.
- Menovaný export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: priamo zobrazí panel vyhľadávania a vráti funkciu na zatvorenie.
- `sourceGet(lang, signal)` prijíma kód jazyka a nepovinný signál zrušenia a vráti pole položiek alebo Promise, ktoré sa vyrieši do tohto poľa. Každá položka má tvar `[name, brief, href?]` – názov, stručný popis a nepovinný odkaz. Pri neprítomnosti výsledkov vráti `[]`. Pri prepnutí jazyka, zmene zdroja údajov alebo zatvorení panela sa zruší starý signál; oneskorené výsledky novo zoznam nezakryjú.
- `onPick(item)` prijíma kompletnú vybranú položku, vrátená hodnota nie je potrebná. Komponent ihneď po vyvolaní zavrie panel.
