# Navigationstidslinje med årgrupperede datokort

En fastgjort årstidslinje til blogindlæser og versionslog. På desktop vises den som flydende glas-kort uden skygge og med en `3px double`-markering. På mobilenheder (`<= 860px`) foldes den automatisk sammen til en vandret, fastgjort glidebane med en `Side`-skuffe til fuld arkivvisning. Understøtter CSR-gengivelse og SSG-statisk hydrering.

## Brugseksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motorudgivelse', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progressiv hydrering af statisk DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametre og eksport

- Standardeksport `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returnerer `{ setGroups, setActive, setTitle, unmount }`
- Navngivet eksport `timelineHydrate(root, pop_dom, onPick)`: centrerer det markerede kort på mobilenheder og knytter arkivskuffen til aktiveringsknappen; returnerer afinstalleringsfunktionen
