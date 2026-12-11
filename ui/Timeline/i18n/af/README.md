# Jaargroeperingsdatumkaarte-tydlynavigasie

'n Vastplakkende jaartydlynavigasie vir blogartikellyste en weergawelogboeke. Op lessenaars word dit as vloeibareglaskaarte sonder buitenskadu met 'n `3px double`-keusekader vertoon; op mobiele toestelle (`<= 860px`) klap dit outomaties saam tot 'n horisontale vashegte glybaan, aangevul deur die `Side`-arkieflaai met volledige inhoud. Ondersteun CSR-weergawe en SSG-statische hidrasie.

## Gebruiksvoorbeeld

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Enjinvrystelling', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Stapsgewyse hidrasie van statiese DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameters en uitvoer

- Die verstekuitvoer is `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` en gee `{ setGroups, setActive, setTitle, unmount }` terug
- Die benoemde uitvoer is `timelineHydrate(root, pop_dom, onPick)`: dit sentreer die uitgeligte kaart op mobiele toestelle en koppel die arkieflaai aan die aktiveerknoppie; dit gee die ontkoppelingsfunksie terug
