# Tidsaxelnavigering med årsgrupperade datumkort

Årgrupperad datumkortslista för blogginläggslistor och versionsloggar. På skrivbord visas som fast sidopanel, och på smala skärmar (`<= 860px`) visas den som en vanlig lista med sidans bredd. Stöder CSR-rendering och statisk hydrering med SSG.

## Användningsexempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Motorrelease', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progressiv hydrering av statisk DOM (montera taggfilter i rullgardinsmeny)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrar och export

- Standardexporterar `Timeline(dom, title, group_li, onPick, extraRender)`: returnerar `{ setGroups, setActive, setTitle, unmount }`
- Namngiven export `timelineHydrate(root)`: hydrerar den av SSR direkt renderade `.TagFilter`-rullgardinsmenyn till `ui/TagFilter`, döljer kort som inte matchar enligt kortens `data-tag` samt tomma år, och returnerar en avmonteringsfunktion.
