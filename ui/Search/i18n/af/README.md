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

// Metode twee: Stuur die nuutste lys aktief saam met $i18n (tree onmiddellik in werking terwyl die paneel oop is)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameters en uitvoer

- Standaard uitvoer `Search(dom, source, pop_dom, onPick)`: Koppel die soekknoppie en globale kortpaaie aan en gee `[setList, unmount]` terug
- Genaamde uitvoer `searchOpen(pop_dom, source, onPick, onClose)`: Wys die soekpaneel direk aan en gee die sluitfunksie terug
- `source`: Ondersteun 'n lysarray van `[name, brief, href?]` of 'n dinamiese laaifunksie `(lang) => list | Promise<list>`
