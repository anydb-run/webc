# Komponenta na vyhľadávanie v globálnom paneli príkazov

Kruhové matné vyhľadávacie tlačidlo spolu s vyskakovacím panelom filtrovania, podporuje klávesové skratky `/` a `Cmd+K`, výber šipkami nahor a nadol na klávesnici a adaptívne rozloženie pre softvérovú klávesnicu na mobilných zariadeniach.

## Príklad použitia

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Komponent na kopírovanie jedným kliknutím', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametre a exporty

- Predvolene sa exportuje `Search(dom, listGet, pop_dom, onPick)`: namontuje vyhľadávacie tlačidlo a globálne klávesové skratky a vráti `unmount()`
- Názvovo sa exportuje `searchOpen(pop_dom, listGet, onPick, onClose)`: priamo otvorí vyhľadávací panel a vráti funkciu na jeho zatvorenie
- `listGet`: podporuje pole alebo synchronickú/asynchrónnu funkciu, ktorá vráti zoznam v tvare `[name, brief, href?]`
