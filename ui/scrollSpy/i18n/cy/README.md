# Dilyn a phwyntio angorion sgrolio

Gwrando sgrolio JS ysgafn a hollol syml, sy'n cyfrifo'n real-amser mynegai'r teitl a ddarllenir ar hyn o bryd o fewn y ffenestr neu'r cynhwysydd sgrolio, gan yrru'r taflen gynnwys ochr i gael ei phwyntio'n awtomatig; darperir hefyd y offeryn sganio teitlau awtomatig `spyScan`.

## Enghraifft o ddefnydd

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Paramedrau ac allforio

- Allforio rhagosgol `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：gwrando ar ddigwyddiadau sgrolio `scroll_view`, pan fydd mynegai'r elfen sy'n cyd-fynd yn newid, galw `onActive(idx, el)`; dychwelyd y ffwythiant glanhau `unmount()`
- Allforio enwedig `spyScan(container, sel = 'h2[id], h3[id]')`：sganio elfennau teitl ag `id` o fewn y cynhwysydd, a dychwelyd `[[id, text, level, el], ...]`
