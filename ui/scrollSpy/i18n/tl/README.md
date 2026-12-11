# Pagsubaybay at Pag-highlight sa Scroll Anchor

Isang magaan at purong JS na scroll listener na real-time na kinakalkula ang index ng kasalukuyang nababasang heading sa loob ng viewport o scroll container, na nagti-trigger ng awtomatikong pag-highlight sa sidebar na table of contents; nagbibigay din ito ng awtomatikong title scanning tool na `spyScan`.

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

- Default na inilalabas ang `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: sinusubaybayan nito ang mga scroll event sa `scroll_view`; kapag nagbago ang index ng tumutugmang elemento, tatawagin ang callback na `onActive(idx, el)`; nagbabalik din ito ng cleanup function na `unmount()`.
- Named export na `spyScan(container, sel = 'h2[id], h3[id]')`: ini-scan nito ang mga heading element na may `id` sa loob ng container, at nagbabalik ng `[[id, text, level, el], ...]`.
