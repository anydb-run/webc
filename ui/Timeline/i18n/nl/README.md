# Jaargroepering van datakaarten met tijdlijn-navigatie

Jaargroeperingslijst met datumkaarten voor blogartikeloverzichten en versielogs; op desktop een vastgezette zijbalk, op smalle schermen (`<= 860px`) een gewone lijst op paginabreedte, met ondersteuning voor CSR-rendering en statische SSG-hydratatie.

## Gebruiksvoorbeeld

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Motorrelease', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Progressieve hydratatie van de statische DOM (tag-driehoekskiesfilter monteren)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameters en exports

- Standaardexport `Timeline(dom, title, group_li, onPick, extraRender)`: retourneert `{ setGroups, setActive, setTitle, unmount }`
- Genoemde export `timelineHydrate(root)`: hydrateert de via SSR rechtstreeks gerenderde `.TagFilter`-dropdown tot `ui/TagFilter`, verbergt niet-overeenkomende kaarten en lege jaargroepen op basis van de `data-tag` van de kaart, en retourneert een onmountfunctie.
