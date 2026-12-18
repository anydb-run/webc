# Navigationstidslinje med årgrupperede datokort

Års-grupperet datokortliste til blogindlægsfortegnelser og versionslogfiler. På desktop vises som fastgjort sidebjælke; på smalle skærme (`<= 860px`) nedgraderes til almindelig liste med sidens bredde. Understøtter CSR-gengivelse og statisk SSG-hydrering.

## Brugseksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motorudgivelse', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progressiv statisk DOM-hydrering (montering af tag-rullemenu til filtrering)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametre og eksport

- Defaultudførsel `Timeline(dom, title, group_li, onPick, extraRender)`: returnerer `{ setGroups, setActive, setTitle, unmount }`
- Navngivet udførsel `timelineHydrate(root)`: hydrerer SSR-genererede `.TagFilter`-rullemenuer til `ui/TagFilter`, skjuler kort der ikke matcher baseret på kortets `data-tag` samt tomme år, og returnerer en afinstallationsfunktion
