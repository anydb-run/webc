# Globale kommandopaneel-soekkomponent

'n Ronde gematigde glas-soekknoppie saam met 'n opspringende filterpaneel, wat die `/`- en `Cmd+K`-kortpaaie ondersteun, outomatiese opdatering van die soekdatabron sonder 'n bladsyverversing by taalwissel, sleutelbord-ops/af-kies, en aanpasbare uitleg vir die sagtewaretoetsbord op mobiele toestelle.

## Gebruiksvoorbeeld

```js
// Metode een: Oordra 'n (lang) => lyslaaier, data word outomaties sonder 'n bladsyverversing opgedateer by taalwissel
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metode twee: Gebruik $i18n om die nuutste laaifunksie aktief deur te stuur (tree onmiddellik in werking terwyl die paneel oop is)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parameters en uitvoer

- Standaard-uitvoer `Search(dom, source, pop_dom, onPick)`: koppel die soekknoppie en globale kortpaaie, en gee `[setList, unmount]` terug; `setList(nextSource)` aanvaar ook 'n laaifunksie
- Genaamde uitvoer `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: open die soekpaneel direk en gee die sluitingsfunksie terug
- `source(lang)`: 'n laaifunksie wat 'n `[name, brief, href?]`-lys of 'n Promise teruggee; word outomaties weer aangeroep wanneer die taal verander word
