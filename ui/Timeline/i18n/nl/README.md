# Jaargroepering van datakaarten met tijdlijn-navigatie

Jaargroeperingslijst met datumkaarten voor blogartikeloverzichten en versielogs; op desktop een vastgezette zijbalk, op smalle schermen (`<= 860px`) een gewone lijst op paginabreedte, met ondersteuning voor CSR-rendering en statische SSG-hydratatie.

## Integratiepunten

De tijdlijn gebruikt een gegroepeerde lijst als databron. Na het doorgeven van `onPick(href, name)` verzorgt de applicatie de navigatie. `init(title, group_li)` werkt de titel, de jaargroepen en het totaal synchroon bij. `setActive(indexOrHref)` werkt alleen het huidige item bij. Voor een statische pagina volstaat het aanroepen van `timelineHydrate(root)` om de tagfiltering over te nemen.

## Gebruiksvoorbeeld

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Engine-release', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progressieve hydratatie van de statische DOM (tag-driehoekskiesfilter monteren)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameters en exports

- `Timeline(dom, onPick = null, extraRender = null)` retourneert `[init, setActive, unmount]`.
- `init(title, group_li)` werkt de titel, de groepen en het aantal bij. Elke groep is `[jaar, lijst met artikelen]` en elk artikel is `[titel, datum, link, geselecteerd, ISO-datum]`. De link is standaard een lege string, geselecteerd is standaard false en als de ISO-datum wordt weggelaten, wordt de weergegeven datumtekst gebruikt.
- `setActive(indexOrHref)` werkt het huidige item bij op basis van een index vanaf nul of een linkadres. Na het doorgeven van `onPick(href, name)` voorkomt een klik op een kaart de standaardnavigatie en wordt de callback aangeroepen; nadat de callback terugkeert, bepaalt de applicatie de navigatie.
- `extraRender(act)` ontvangt bij de eerste montage het knooppunt van de actiezone, kan knoppen of componenten toevoegen en retourneert een opruimfunctie.
- De benoemde export `timelineHydrate(root)`: hydrateert de rechtstreeks via SSR gerenderde `.TagFilter`-dropdown tot `ui/TagFilter`, verbergt op basis van de `data-tag` van de kaarten niet-overeenkomende kaarten en lege jaren, en retourneert een unmount-functie.
