# Desplazamenduko ankoren nabarmendura-seguimendua

Desplazamendua monitorizatzeko JS huts eta arina: beiratean edo desplazamendu-kontean unean irakurtzen ari den izenburuaren indizea kalkulatzen du denbora errealean, alboko zerrendaren nabarmendura automatikoa azartzeko; izenburuak automatikoki eskaneatzeko `spyScan` tresna ere eskaintzen du.

## Integraziorako oinarrizko puntuak

Ignatu irakurketa-ordenean antolatutako izenburu-nodoak eta `onActive(index, el)`. Lotzean berehala sinkronizatu uneko elementua; gero, soilik hautatutako elementua aldatzean deitu callback-a. Testu nagusia berreraiki ondoren, lehenik kendu entzule zaharra, eta ondoren izenburuen zerrenda berriarekin berriro lotu.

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

- Lehenetsita esportatzen du `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` funtzioa: `target_li` elementuen array finko bat da; `scroll_view`-ren biraketa-gertaerak entzuten ditu, eta hautatutako elementuaren indexa aldatzen denean, `onActive(idx, el)` funtzioa deitzen du. `unmount()` garbitze-funtzioa itzultzen du.
- Esportazio izendatua `spyScan(container, sel = 'h2[id], h3[id]')`: kontean dauden `id` duten izenburu-elementuak eskaneatzen ditu, eta `[[id, text, level, el], ...]` itzultzen du
