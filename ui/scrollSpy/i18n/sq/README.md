# Ndjekja e theksimit të ankorave gjatë rrëshqitjes

Monitorues i lehtë i rrëshqitjes, i bazuar vetëm në JS, që llogarit në kohë reale indeksin e titullit aktual të lexuar brenda dritares ose kontejnerit të rrëshqitjes, duke shtyrë theksimin automatik të përmbajtjes në shirin anësor; ofron gjithashtu mjetin e skanimit automatik të titujve `spyScan`.

## Pika kryesore të integrimit

Transmetoni nyjet e titujve të renditura sipas radhës së leximit dhe `onActive(index, el)`. Gjatë lidhjes, elementi aktual sinkronizohet menjëherë; më pas, thirrja e kthimit ndodh vetëm kur ndryshon elementi i përputhur. Pas rindërtimit të përmbajtjes kryesore, hiqet fillimisht dëgjuesi i vjetër dhe më pas lidhja përsëritet me listën e re të titujve.

## Shembuj përdorimi

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrat dhe eksportet

- Defaultisht eksporton `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` është fikse si një varg elementesh, dëgjon ngjarjen e rrëshqitjes së `scroll_view` dhe, kur indeksi i elementit përkatës ndryshon, thërret `onActive(idx, el)`; kthen funksionin e pastrimit `unmount()`
- Eksporti me emërtim `spyScan(container, sel = 'h2[id], h3[id]')`: skanon elementet e titujve me `id` brenda kontejnerit dhe kthen `[[id, text, level, el], ...]`
