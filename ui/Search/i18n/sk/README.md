# Komponenta na vyhľadávanie v globálnom paneli príkazov

Kruhové matné sklenené vyhľadávacie tlačidlo s vyskakovacím panelom filtrovania, podporuje klávesové skratky `/` a `Cmd+K`, automatickú aktualizáciu zdroja vyhľadávacích údajov bez obnovenia stránky pri prepnutí jazyka, výber pomocou šípok nahor a nadol na klávesnici aj adaptívne rozloženie softvérovej klávesnice na mobilných zariadeniach.

## Príklad použitia

```js
// Spôsob 1: Odovzdajte (lang) => načítavač zoznamu, pri prepnutí jazyka sa údaje automaticky aktualizujú bez obnovenia stránky
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Spôsob 2: Využite $i18n na aktívne odoslanie najnovšieho zoznamu (platí okamžite počas otvoreného panela)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametre a exporty

- Predvolený export `Search(dom, source, pop_dom, onPick)`: pripojí vyhľadávacie tlačidlo a globálne klávesové skratky, vráti `[setList, unmount]`
- Menovaný export `searchOpen(pop_dom, source, onPick, onClose)`: priamo otvorí vyhľadávací panel a vráti funkciu na zatvorenie
- `source`: podporuje pole položiek `[name, brief, href?]` alebo dynamickú načítavaciu funkciu `(lang) => list | Promise<list>`
