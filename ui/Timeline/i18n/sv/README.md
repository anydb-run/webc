# Tidsaxelnavigering med årsgrupperade datumkort

Årgrupperad datumkortslista för blogginläggslistor och versionsloggar. På skrivbord visas som fast sidopanel, och på smala skärmar (`<= 860px`) visas den som en vanlig lista med sidans bredd. Stöder CSR-rendering och statisk hydrering med SSG.

## Viktiga punkter för anslutning

Tidslinjen använder en grupperad lista som datakälla. När `onPick(href, name)` anropas hanterar applikationen vidarebefordran. `init(title, group_li)` uppdaterar synkront rubriken, årsgrupperna och det totala antalet. `setActive(indexOrHref)` uppdaterar endast det aktuella objektet. För statiska sidor behöver man endast anropa `timelineHydrate(root)` för att ta över taggfiltreringen.

## Användningsexempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogg', [
  ['2026', [['Motorrelease', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progressiv hydrering av statisk DOM (montera taggfilter i rullgardinsmeny)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrar och export

- `Timeline(dom, onPick = null, extraRender = null)` returnerar `[init, setActive, unmount]`.
- `init(title, group_li)` uppdaterar rubriken, grupperna och antalet. Varje grupp är `[år, artikel-lista]` och varje artikel är `[titel, datum, länk, markerad?, ISO-datum]`. Länken är som standard en tom sträng, markerad är som standard false, och om ISO-datumet utelämnas används den visade datumtexten.
- `setActive(indexOrHref)` uppdaterar det aktuella objektet baserat på ett nollbaserat index eller en länkadress. Om `onPick(href, name)` anges förhindras den ursprungliga vidarebefordran när ett kort klickas, och en callback anropas. Efter att callbacken returnerat avgör applikationen navigeringen.
- `extraRender(act)` tar emot noden för åtgärdsområdet vid den första monteringen. Man kan lägga till knappar eller komponenter och returnera en städningsfunktion.
- Namngiven export `timelineHydrate(root)`: hydrerar den från SSR direkt renderade `.TagFilter`-rullgardinsmenyn till `ui/TagFilter`, döljer kort som inte matchar taggen samt tomma år baserat på kortens `data-tag`, och returnerar en avmonteringsfunktion.
