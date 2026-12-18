# Jaargroeperingsdatumkaarte-tydlynavigasie

'n Lys van datumkaarte wat per jaar gegroepeer is, gerig op blogartikellyste en weergawelogboeke; op lessenaars is dit 'n vasgesteekte sybalk, op smal skerms (`<= 860px`) word dit 'n gewone lys met die bladsy se breedte, en dit ondersteun CSR-aflewering en SSG-statiese hidrasie.

## Gebruiksvoorbeeld

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Enjinvrystelling', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Stapsgewyse hidrasie van statiese DOM (opgehangde etiket-uittrekkeursifilter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameters en uitvoer

- Standaard-eksport `Timeline(dom, title, group_li, onPick, extraRender)`: gee `{ setGroups, setActive, setTitle, unmount }` terug
- Genaamde eksport `timelineHydrate(root)`: hidreer die deur SSR regstreeks gelewerde `.TagFilter`-uittrekkeursie na `ui/TagFilter`, verberg kaarte wat nie met die `data-tag` ooreenstem nie en leë jare, en gee die afkoppelingsfunksie terug
