# Gada grupēšanas datu karšu laika līnijas navigācija

Uz augšu piesaistāma gadu laika līnijas navigācija, kas paredzēta emuāra rakstu sarakstiem un versiju žurnāliem. Darbvirsmā tā tiek attēlota kā šķidra stikla kartītes bez ārējām ēnām ar `3px double` izvēles iezīmi, savukārt mobilajās ierīcēs (`<= 860px`) tā automātiski saraujas horizontālā piesaistītā slīdsvītrā un tiek papildināta ar pilna apjoma arhīva atvilktni `Side`. Atbalstīta gan CSR renderēšana, gan SSG statiskā hidratācija.

## Lietošanas piemērs

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Emuārs',
  [['2026', [['Dzinēja izlaidums', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Pakāpeniska statiskā DOM hidratācija
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametri un eksportēšana

- Noklusējuma eksports `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: atgriež `{ setGroups, setActive, setTitle, unmount }`
- Nosauktais eksports `timelineHydrate(root, pop_dom, onPick)`: centrē mobilajā ierīcē izcelto kartīti un piesaista arhīva atvilktni aktivizēšanas pogai; atgriež atinstalēšanas funkciju
