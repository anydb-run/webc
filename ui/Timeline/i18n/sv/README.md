# Tidsaxelnavigering med årsgrupperade datumkort

En fastnålad tidsaxelnavigering med årsgrupperade datumkort, avsedd för blogginläggslistor och versionsloggar. På skrivbord visas den som flytande glas-kort utan skugga och med en `3px double`-markeringsram. På mobila enheter (`<= 860px`) dras den automatiskt ihop till en horisontell, fastnålad skjutjärnsskena och kombineras med en `Side`-låda för fullständig arkivåtkomst. Stöder CSR-rendering och statisk hydrering med SSG.

## Användningsexempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Motorrelease', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progressiv statisk DOM-hydrering
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametrar och export

- Standardexporten `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returnerar `{ setGroups, setActive, setTitle, unmount }`
- Namngiven export `timelineHydrate(root, pop_dom, onPick)`: centrerar det markerade kortet på mobila enheter och fäster arkivlådan vid utlösarknappen. Returnerar en avmonteringsfunktion.
