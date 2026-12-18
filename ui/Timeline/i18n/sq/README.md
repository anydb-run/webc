# Navigim kronologjik me karta datash të grupuara sipas vitit

Listë kartash datash të grupuara sipas vitit, e orientuar për listën e artikujve të blogut dhe regjistrin e versioneve; në desktop, shiriti anësor i ngjitur në krye, ndërsa në ekrane të ngushta (`<= 860px`) degradon në një listë të zakonshme me gjerësi faqes; mbështet renderim CSR dhe hidratim statik SSG.

## Shembull përdorimi

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Lëshimi i motorit', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidratim progresiv i DOM-it statik (montimi i filtrit me rënie të etiketave)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametra dhe eksportimet

- Eksporti parazgjedhur `Timeline(dom, title, group_li, onPick, extraRender)`: kthen `{ setGroups, setActive, setTitle, unmount }`
- Ekspori me emërtim `timelineHydrate(root)`: hidraton dropdown-in `.TagFilter` të nxjerrë drejtpërdrejt nga SSR në `ui/TagFilter`, fsheh kartat që nuk përputhen sipas `data-tag`-it të kartës dhe vitet bosh; kthen funksionin e çmontimit.
