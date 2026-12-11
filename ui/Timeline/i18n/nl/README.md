# Jaargroepering van datakaarten met tijdlijn-navigatie

Vastzittende jaartijdlijn-navigatie voor blogartikellijsten en versielogs. Op desktop weergegeven als vloeibare glazen kaarten zonder buitenschaduw en met een `3px double`-selectierand; op mobiel (`<= 860px`) automatisch ingeklapt tot een horizontale, vastzittende schuifbaan, aangevuld met een `Side`-lade voor het volledige archief. Ondersteunt CSR-rendering en SSG-statische hydratatie.

## Gebruiksvoorbeeld

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motorrelease', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progressieve hydratatie van statische DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameters en exports

- Standaard export `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: retourneert `{ setGroups, setActive, setTitle, unmount }`
- Genoemde export `timelineHydrate(root, pop_dom, onPick)`: centreert de gemarkeerde mobiele kaart en koppelt de archieflade aan de triggerknop; retourneert de unmount-functie.
