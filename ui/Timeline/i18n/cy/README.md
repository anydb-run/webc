# Llywiod Amserlinell Cardiau Dyddiad wedi'u Grwpio yn ôl Blwyddyn

Llywiod amserlinell flwyddyn sy'n aros ar frig y sgrin ar gyfer rhestrau erthyglau blog a logiau fersiynau; ar debygion, mae'n ymddangos fel cardiau gwydr hylifol heb gysgod allanol a ffram ddewis `3px double`, tra ar ddyfeisiau symudol (`<= 860px`) mae'n crynhoi'n awtomatig i lôn llorweddol sy'n ymddeglu, gyda thrwst archif llawn `Side`; mae'n cefnogi rhaglennu CSR a hydradiad statig SSG.

## Enghraifft Defnydd

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Cyhoeddiad y Peiriant', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// DOM statig â hydradiad graddol
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Paramedrau ac Allforio

- Allforio rhagosodedig `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: yn dychwelyd `{ setGroups, setActive, setTitle, unmount }`
- Allforio enwedig `timelineHydrate(root, pop_dom, onPick)`: yn canolbwyntio'r cardiau amlwg ar ddyfeisiau symudol ac yn atodi'r trwst archif i'r botwm ysgogi; yn dychwelyd ffwythiant dadgysylltu
