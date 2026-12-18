# Timeline navigation ng mga date card na nakagroup ayon sa taon

Listahan ng mga date card na naka-grupo ayon sa taon para sa listahan ng blog post at version log; sa desktop, isang sticky sidebar ito, habang sa narrow screen (`<= 860px`) ay nagiging ordinaryong listahan na kasing-lapad ng page. Sinusuportahan ang CSR rendering at SSG static hydration.

## Halimbawa ng paggamit

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Paglabas ng engine', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progresibong hydration ng static DOM (pag-mount ng tag dropdown filter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Mga parameter at export

- Default na export ng `Timeline(dom, title, group_li, onPick, extraRender)`: nagbabalik ng `{ setGroups, setActive, setTitle, unmount }`
- Named export na `timelineHydrate(root)`: ini-hydrate ang SSR-direct na `.TagFilter` dropdown upang maging `ui/TagFilter`; batay sa `data-tag` ng card, itinatago ang mga hindi tumutugmang card at ang mga walang laman na grupo ng taon; nagbabalik ng unmount function
