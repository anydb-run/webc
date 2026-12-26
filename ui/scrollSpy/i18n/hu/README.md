# Görgetési horgonyok kiemelésének követése

Könnyűsúlyú, tisztán JS-alapú görgetésfigyelő, amely valós időben kiszámítja a nézet vagy a görgethető tartályban éppen olvasott cím indexét, és vezérli az oldalsáv könyvtárának automatikus kiemelését; emellett a `spyScan` cím-automatikus beolvasó eszközt is kínál.

## Beillesztési kulcspontok

Adja át a beolvasási sorrendben rendezett címcsomópontokat és az `onActive(index, el)` kezelőt. A kötésnél azonnal szinkronizálja az aktuális elemet; később csak akkor hívja meg a visszahívást, ha az egyező elem megváltozik. A tartalom újrakészítése után előbb szüntesse meg a régi figyelőt, majd az új címlista segítségével kösse újra.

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

- Alapértelmezés szerint exportálja a `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` függvényt: a `target_li` rögzített elemtömb, figyeli a `scroll_view` görgetési eseményeit, és amikor a megfelelő elem indexe megváltozik, meghívja az `onActive(idx, el)` függvényt; visszaadja az `unmount()` tisztítófüggvényt.
- Név szerinti export: `spyScan(container, sel = 'h2[id], h3[id]')` – beolvassa a konténerben található `id`-vel ellátott címelemeket, és `[[id, text, level, el], ...]` formátumú eredményt ad vissza.
