# Aastate kaupa jaotatud kuupäevakaartide ajajoone navigatsioon

Blogipostituste loendite ja versioonilogide jaoks mõeldud külge kinnituv aastate ajajoone navigatsioon, mis täistekstivälgenduses kuvatakse ilma varjuta vedeliku klaasist kaartidena ja `3px double` valikusraamiga; mobiilseadmetel (`<= 860px`) tõmbub see automaatselt kokku horisontaalseks kleepuvaks liugrauks, millega kaasneb `Side` täieliku arhiivi sahtel. Toetab CSR-renderdamist ja SSG staatilist hüdratatsiooni.

## Kasutusnäide

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogi',
  [['2026', [['Mootori väljaandmine', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Progresiivne staatilise DOM-i hüdratsioon
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parameetrid ja eksport

- Vaikimisi eksport `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: tagastab `{ setGroups, setActive, setTitle, unmount }`
- Nimetatud eksport `timelineHydrate(root, pop_dom, onPick)`: tsentreerib mobiilseadme esiletõstetud kaardi ja kinnitab käivituspulbrile arhiivisahtli; tagastab desinstallimise funktsiooni
