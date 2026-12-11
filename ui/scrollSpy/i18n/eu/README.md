# Desplazamenduko ankoren nabarmendura-seguimendua

Desplazamendua monitorizatzeko JS huts eta arina: beiratean edo desplazamendu-kontean unean irakurtzen ari den izenburuaren indizea kalkulatzen du denbora errealean, alboko zerrendaren nabarmendura automatikoa azartzeko; izenburuak automatikoki eskaneatzeko `spyScan` tresna ere eskaintzen du.

## Erabilera-adibidea

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametroak eta esportazioak

- Esportazio lehenetsia `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `scroll_view`-ren desplazamendu-gertaerak entzuten ditu; ukitutako elementuaren indizea aldatzean, `onActive(idx, el)` deitzen du, eta garbitze-funtzioa itzultzen du: `unmount()`
- Esportazio izendatua `spyScan(container, sel = 'h2[id], h3[id]')`: kontean dauden `id` duten izenburu-elementuak eskaneatzen ditu, eta `[[id, text, level, el], ...]` itzultzen du
