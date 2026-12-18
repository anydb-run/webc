# Navîgasyona xêz-demê ya kartên dîrokî bi komkirina salan

Lîsteya kartên dîrokê yên bi salan komkirî ji bo lîsteya gotarên blogê û tomarên guhertoyan; li ser maseyê wekî panelê kêlekê yê bi cihmayî tê nîşandan, li ekrana teng (`<= 860px`) dibe lîsteyeke asayî bi firehiya rûpelê, û renderkirina CSR û hîdrasyona statîk a SSG piştgirî dike.

## Mînakên bikaranînê

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Rilêza motorê', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hîdrasyona pêşveçûyî ya DOM-a statîk (filtreya kişandinê ya bi etiketa veavakirî)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametre û derxistin

- Bi awayê standard `Timeline(dom, title, group_li, onPick, extraRender)` tê derxistin: `{ setGroups, setActive, setTitle, unmount }` vedigere.
- Bi nav `timelineHydrate(root)` tê derxistin: `.TagFilter`-a ku rasterast ji SSR hatiye derxistin, wekî `ui/TagFilter` hîdre dike; li gorî `data-tag`-a kartan, kartên ku naguncin û salên vala veşêre, û fonksiyona rakirinê vedigere.
