# Takmonterad matt sidofält-navigeringsmeny

Sömlöst tak- och sidonavigationspanel i flytande glas (utan yttre skugga), som med `var(--nav-top, 68px)` mjukt synkroniseras med den övre navigeringsfältets inkollapsning/visning för att positionera sig och begränsa den synliga höjden. Den har inbyggd titelseparerare, flernivåindragning (`.L3`) samt en blå indikator till vänster för det aktuella läget, och stöder dynamisk CSR-rendering samt progressiv hydrering med SSG.

## Viktiga punkter för anslutning

Skicka med en lista med `[label, href, active, level]` för att bevara länkens ursprungliga beteende. Vid behov av intern navigering, skicka med `onPick(href, index, label)`; det valda alternativet uppdateras först. För befintliga statiska menyer kan `menuHydrate` användas direkt för bindning. Vid avmontering anropas motsvarande rensningsfunktion.

## Användningsexempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentation', [
  ['Snabbstart', '#start', true],
  ['Innehållsförteckning', '#tree', false, 3]
])

// Progressivt hydrerad statiskt renderad DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrar och export

- `Menu(dom, onPick = null, cls = '')` fäster sidomenyn och returnerar `{ root, init, setActive, unmount }`. `cls` läggs till som klassnamn på rot-elementet.
- `init(title, item_li)` uppdaterar synkront rubriken och länklistan. Varje element är `[label, href, active?, level?]`. Om `level` är större än 2 används indragklasser som `.L3`; om det utelämnas behandlas det som ett förstahandsnivåelement. Om rubriken är en tom sträng döljs rubrikfältet.
- `setActive(indexOrHref)` uppdaterar det aktuella elementet baserat på nollbaserat index eller länkadress och skrollar till en synlig position.
- När `onPick(href, index, label)` skickas med uppdateras det aktuella elementet innan länken klickas, den ursprungliga navigeringen blockeras och en callback anropas. Efter att callbacken returnerat avgör applikationen om navigering ska ske.
- Namngiven export `menuHydrate(root, onPick = null)`: tar direkt över ett förrenderat `.Menu`-element och returnerar `[setActive, unmount]`. Om elementet saknar `.MenuList` returneras en no-op-funktion.
