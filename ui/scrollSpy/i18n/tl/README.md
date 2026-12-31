# Pagsubaybay at Pag-highlight sa Scroll Anchor

Isang magaan at purong JS na scroll listener na real-time na kinakalkula ang index ng kasalukuyang nababasang heading sa loob ng viewport o scroll container, na nagti-trigger ng awtomatikong pag-highlight sa sidebar na table of contents; nagbibigay din ito ng awtomatikong title scanning tool na `spyScan`.

## Mga Pangunahing Punto sa Pag-integrate

Ipasa ang mga title node na nakaayos ayon sa pagkakasunod-sunod ng pagbasa at ang `onActive(index, el)`. Kapag naka-bind, agad na i-sync ang kasalukuyang item; pagkatapos, mag-callback lamang kapag nagbago ang tumutugmang item. Pagkatapos muling buuin ang pangunahing nilalaman, alisin muna ang lumang listener, at i-bind muli gamit ang bagong listahan ng mga title.

## Halimbawa ng Paggamit

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Mga Parameter at Export

- Default export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: ang `target_li` ay palaging isang array ng mga elemento, nakikinig sa scroll event ng `scroll_view`, at kapag nagbago ang index ng elementong tumugma, tinatawag ang `onActive(idx, el)`, at bumabalik ng cleanup function na `unmount()`
- Named export na `spyScan(container, sel = 'h2[id], h3[id]')`: ini-scan nito ang mga heading element na may `id` sa loob ng container, at nagbabalik ng `[[id, text, level, el], ...]`.
