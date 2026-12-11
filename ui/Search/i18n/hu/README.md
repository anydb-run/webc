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

// Második módszer: az $i18n segítségével aktívan továbbítsd a legfrissebb listát (a panel megnyitása közben azonnal érvényesül)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Paraméterek és exportálás

- Alapértelmezett export: `Search(dom, source, pop_dom, onPick)` – csatolja a keresőgombot és a globális billentyűparancsokat, visszaadja `[setList, unmount]`
- Név szerinti export: `searchOpen(pop_dom, source, onPick, onClose)` – közvetlenül megnyitja a keresőpanelt, és visszaadja a bezárási függvényt
- `source`: támogatja a `[name, brief, href?]` listatömböt, vagy a `(lang) => list | Promise<list>` dinamikus betöltési függvényt
