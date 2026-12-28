# NavMenu responsief topnavigatiemenu

Op desktop worden horizontaal onafhankelijke glazen capsule-navigatielinks getoond (hergebruikt `.BtnP` van `Btn`, met dezelfde hoogte en textuur als `.BtnC` rechts; het actieve item `.A` wordt aangegeven met een ingedeukte schaduw). Bij een viewportbreedte `<= 700px` wordt dit automatisch ingeklapt tot een rond hamburgermenu. Bij de eerste klik wordt de zijbalknavigatie `ui/Side` on-demand geladen. Er wordt tevens een progressief gehydrateerde, statisch gerenderde HTML-`<a>`-linklijst ondersteund.

## Integratiepunten

Roep `NavMenu(dom, pop_dom?, onPick?)` aan om de component te koppelen; dit retourneert `[init, setActive, unmount]`. Gebruik `init(items, active?)` om zowel de links als de huidige pagina in te stellen. Elk item hoeft alleen `[label, href]` te bevatten. Voor de huidige pagina kun je een linkadres of een index vanaf 0 doorgeven; als dit wordt weggelaten, blijft de vorige selectie behouden. Gebruik `setActive(key)` om alleen de huidige pagina te wijzigen.

Zowel de desktopnavigatie als de mobiele zijbalk maken gebruik van de optionele `onPick(href, index, label)`, die geen retourwaarde vereist. Als een callback wordt meegegeven, handelt de applicatie de navigatie af. Voor statische navigatie roep je `navMenuHydrate` aan om bestaande links te binden; bij het verwijderen roep je de geretourneerde opruimfunctie aan.

## Gebruik

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-side rendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Home', '/zh/'],
  ['Documentatie', '/zh/doc/dev'],
  ['Componenten', '/zh/ui/']
], '/zh/')

// SSG statische HTML met progressieve hydratatie (behoudt de direct gerenderde <a>-tags voor SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Kenmerken

- De desktopstijl `.NavList > .NavLink.BtnP` en de mobiele ladestijl `.NavDrawer > .NavLink` delen dezelfde status.
- De desktop-linkstijl komt volledig uit `.BtnP`, zonder extra omranding; de linkerrand ligt op dezelfde lijn als de paginainhoud `.PageW`, waardoor geen compensatie met negatieve buitenmarge nodig is.
- Ondersteunt zowel vooraf gerenderde SSG-output als web-client-side rendering

## Parameters en exports

- Standaard wordt `NavMenu(dom, pop_dom = null, onPick = null)` geëxporteerd, die `[init, setActive, unmount]` retourneert. `pop_dom` is de container voor de mobiele zijbalk; als deze wordt weggelaten, wordt de root-node van het menu gebruikt.
- `init(items, active = vorige selectie)` stelt de linklijst en het actieve item in. Elk item is `[label, href]`. Voor `active` kun je een linkadres of een index vanaf nul doorgeven.
- `setActive(indexOrHref)` werkt het actieve item bij en klapt de mobiele zijbalk in. `onPick(href, index, label)` wordt getriggerd bij een klik op desktop of in de zijbalk; het actieve item is dan al bijgewerkt en de standaardnavigatie is geblokkeerd.
- Genamed export `navMenuHydrate(root, pop_dom = $root(), onPick = null)` neemt de vooraf gerenderde `.NavMenu` over. `pop_dom` is standaard de root-node van de pagina; de functie retourneert een ontkoppelingsfunctie. Als knoppen of de lijst ontbreken, retourneert deze een no-op-functie.
