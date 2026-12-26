# Gematteerd vastplafond-zijbalknavigatiemenu

Naadloos zwevend glazen plafond- en zijpaneel voor navigatie (zonder externe schaduw), dat via `var(--nav-top, 68px)` soepel meebeweegt met de bovenste navigatiebalk bij het inklappen/uitklappen, de positie bepaalt en de zichtbare hoogte beperkt. Het bevat een ingebouwde scheidingslijn voor titels, meerlaagse inspringing (`.L3`) en een blauwe indicator aan de linkerkant voor de huidige status. Ondersteunt dynamische CSR-rendering en progressieve hydratatie met SSG.

## Belangrijke punten voor integratie

Geef een `[label, href, active, level]`-lijst door om het standaardgedrag van links te behouden. Voor interne navigatie geeft u `onPick(href, index, label)` mee; het geselecteerde item wordt als eerste bijgewerkt. Voor bestaande statische menu's kunt u `menuHydrate` direct gebruiken om ze te koppelen. Roep bij het ontkoppelen de bijbehorende opruimfunctie aan.

## Gebruiksvoorbeeld

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Documentatie', [
  ['Snel aan de slag', '#start', true],
  ['Mappenstructuur', '#tree', false, 3]
])

// Progressief gehydrateerde statische DOM-rendering
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameters en exports

- `Menu(dom, onPick = null, cls = '')` koppelt de zijbalk en geeft `{ root, init, setActive, unmount }` terug. `cls` wordt toegevoegd aan de classnaam van het root-element.
- `init(title, item_li)` synchroniseert de titel en de linklijst. Elk item heeft de vorm `[label, href, active?, level?]`. Als `level` groter is dan 2, wordt een inspringclass zoals `.L3` gebruikt; bij ontbreken wordt het als een item op het eerste niveau behandeld. Als de titel een lege string is, wordt de titelbalk verborgen.
- `setActive(indexOrHref)` werkt het huidige item bij op basis van een op nul startende index of een linkadres en scrolt het naar een zichtbare positie.
- Nadat `onPick(href, index, label)` is meegegeven, wordt bij het klikken op een link eerst het huidige item bijgewerkt, wordt de standaardnavigatie geblokkeerd en wordt de callback aangeroepen. Na afloop van de callback beslist de applicatie over de navigatie.
- Genoemde export `menuHydrate(root, onPick = null)`: neemt direct de vooraf gerenderde `.Menu`-node over en geeft `[setActive, unmount]` terug. Als de node geen `.MenuList` bevat, worden no-op-functies teruggegeven.
