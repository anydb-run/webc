# Globális parancspanel-kereső komponens

Kerek, matt üveg keresőgomb kiugró szűrőpanellel; támogatja a `/` és a `Cmd+K` billentyűparancsokat, nyelv váltáskor frissítés nélkül automatikusan frissíti a keresési adatkészletet, billentyűzettel felfelé-lefelé történő kijelölést, valamint mobilos szoftveres billentyűzethez adaptív elrendezést kínál.

## Használati példa

```js
// Első módszer: adj át egy (lang) => listatöltő függvényt, a nyelv váltáskor az adatok automatikusan, frissítés nélkül frissülnek
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Második módszer: az $i18n segítségével aktívan továbbítani a legújabb betöltési függvényt (a panel megnyitása során azonnal érvényesül)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Paraméterek és exportálás

- Alapértelmezett export: `Search(dom, source, pop_dom, onPick)` – csatolja a keresőgombot és a globális billentyűparancsokat, `[setList, unmount]` értéket ad vissza, a `setList(nextSource)` szintén betöltési függvényt fogad
- Név szerinti export: `searchOpen(pop_dom, source, onPick, onClose, onPushSub)` – közvetlenül megnyitja a keresőpanelt, és visszadja a záró függvényt
- `source(lang)`: olyan betöltési függvény, amely `[name, brief, href?]` listát vagy Promise-t ad vissza; nyelv váltásakor automatikusan újra meghívódik
