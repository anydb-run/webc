# Navigim kronologjik me karta datash të grupuara sipas vitit

Navigim kronologjik me vite të ngritur në krye, i destinuar për listat e artikujve të blogut dhe regjistrat e versioneve. Në desktop, paraqitet me karta prej xhami të lëngshëm pa hije jashtëre dhe kornizë përzgjedhjeje `3px double`; në pajisjet mobile (`<= 860px`), tkurret automatikisht në një shina horizontale të ngjitur, shoqëruar nga një sirtar i plotë arkivimi `Side`. Mbështet renderimin CSR dhe hidratimin statik SSG.

## Shembull përdorimi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lëshimi i motorit', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Hidratim progresiv i DOM-it statik
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametra dhe eksportimet

- Eksporti parazgjedhur `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: kthen `{ setGroups, setActive, setTitle, unmount }`
- Eksporti me emërtim `timelineHydrate(root, pop_dom, onPick)`: qendëron kartën e theksuar në pajisjet mobile dhe lidh sirtarin e arkivimit me butonin e aktivizimit; kthen funksionin e çmontimit
