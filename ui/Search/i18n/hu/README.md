# Globális parancspanel-kereső komponens

Kerek, matt üveg hatású keresőgomb megjeleníthető szűrőpanellel; támogatja a `/` és a `Cmd+K` gyorsbillentyűket, a billentyűzetes felfelé-lefelé navigációt, valamint a mobil eszközökön a szoftveres billentyűzethez alkalmazkodó elrendezést.

## Használati példa

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Komponens másolása egy kattintással', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Paraméterek és exportálás

- Alapértelmezett export: `Search(dom, listGet, pop_dom, onPick)` – felszereli a keresőgombot és a globális gyorsbillentyűket, visszaadja az `unmount()` függvényt.
- Név szerinti export: `searchOpen(pop_dom, listGet, onPick, onClose)` – közvetlenül megjeleníti a keresőpanelt, és visszaadja a záró függvényt.
- `listGet`: tömböket vagy olyan szinkron/aszinkron függvényeket támogat, amelyek `[name, brief, href?]` listát adnak vissza.
