# Görgetési horgonyok kiemelésének követése

Könnyűsúlyú, tisztán JS-alapú görgetésfigyelő, amely valós időben kiszámítja a nézet vagy a görgethető tartályban éppen olvasott cím indexét, és vezérli az oldalsáv könyvtárának automatikus kiemelését; emellett a `spyScan` cím-automatikus beolvasó eszközt is kínál.

## Használati példa

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paraméterek és exportok

- Alapértelmezett export: `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` – figyelni a `scroll_view` görgetési eseményeit; ha a találati elem indexe megváltozik, visszahívja az `onActive(idx, el)` függvényt; visszatéríti az `unmount()` takarító függvényt.
- Név szerinti export: `spyScan(container, sel = 'h2[id], h3[id]')` – beolvassa a konténerben található `id`-vel ellátott címelemeket, és `[[id, text, level, el], ...]` formátumú eredményt ad vissza.
