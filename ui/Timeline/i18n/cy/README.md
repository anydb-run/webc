# Llywiod Amserlinell Cardiau Dyddiad wedi'u Grwpio yn ôl Blwyddyn

Rhestr o gardiau dyddiad wedi'u grwpio yn ôl blwyddyn ar gyfer rhestrau erthyglau blog a chlogiau fersiwn; ar y ddesg mae'n bar ochr sy'n ymddegu i'r brig, ac ar sgriniau cul (`<= 860px`) mae'n dychwelyd i restr arferol sy'n cyd-fynd â lled y dudalen, gan gefnogi rhaglenwaith CSR a hidredu statig SSG.

## Enghraifft Defnydd

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Cyhoeddiad y Peiriant', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hidredu statig DOM yn raddol (hongian hidlo islaw tagiau)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paramedrau ac Allforio

- Mewnforio rhagosodedig `Timeline(dom, title, group_li, onPick, extraRender)`: yn dychwelyd `{ setGroups, setActive, setTitle, unmount }`
- Mewnforio enwedig `timelineHydrate(root)`: yn hidredu'r islaw `.TagFilter` a gynhyrchwyd yn uniongyrchol gan SSR i `ui/TagFilter`, gan guddio cardiau nad ydynt yn cyd-fynd yn ôl `data-tag` y card a blwyddynnoedd gwag, ac yn dychwelyd ffwythiant dad-hongian
