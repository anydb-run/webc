# NavMenu Responsivt toppunktnavigationsmenu

På desktop vises uafhængige glasagtige kapsler med navigationslinks vandret (genbruger `Btn`'s `.BtnP`, med samme højde og udtryk som `.BtnC` til højre; det aktive element `.A` markeres med en indadvendt skygge). Ved skærmbredde `<= 700px` foldes de automatisk sammen til en rund hamburgerknap. Ved første klik indlæses `ui/Side` sidepanelnavigation efter behov, og der understøttes desuden en statisk renderet HTML-liste med `<a>`-links, som gradvist hydreres.

## Integrationspunkter

Kald `NavMenu(dom, pop_dom?, onPick?)` for at montere; returnerer `[init, setActive, unmount]`. Brug `init(items, active?)` til at indstille både links og aktiv side; hvert element kræver kun `[label, href]`. Aktiv side kan angives som linkadresse eller indeks fra 0; udelades det, beholdes det seneste valg. Skift aktiv side alene med `setActive(key)`.

Desktopnavigation og mobil-drawer deler den valgfrie `onPick(href, index, label)`, som ikke skal returnere noget. Angives callback, håndterer applikationen selve navigationen. Statisk navigation binder eksisterende links via `navMenuHydrate`; ved afinstallation kaldes den returnerede oprydningsfunktion.

## Brug

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientbaseret rendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Forside', '/zh/'],
  ['Dokumentation', '/zh/doc/dev'],
  ['Komponenter', '/zh/ui/']
], '/zh/')

// SSG statisk HTML-progressiv hydrering (bevarer SEO-direkteudskrivning af <a>-tags)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funktioner

- `.NavList > .NavLink.BtnP` på desktop og `.NavDrawer > .NavLink` i mobilpanelet deler samme tilstand.
- På desktop afledes linkstilen udelukkende af `.BtnP` uden ekstra ramme. Den venstre kant flugter med sidens indhold `.PageW`, så der kræves ingen negativ margin til kompensation.
- Understøtter SSG-forudrendering med direkteudskrivning og webklientbaseret rendering

## Parametre og eksport

- Standardeksporten `NavMenu(dom, pop_dom = null, onPick = null)` returnerer `[init, setActive, unmount]`. `pop_dom` er beholderen til mobil-draweren; udelades det, bruges menüens rodnod.
- `init(items, active = sidste valg)` indstiller linklisten og det aktuelle element. Hvert element er `[label, href]`; `active` kan angives som linkadresse eller indeks fra 0.
- `setActive(indexOrHref)` opdaterer det aktuelle element og folder mobil-draweren sammen. `onPick(href, index, label)` udløses ved klik på desktop eller i draweren; det aktuelle element er allerede opdateret, og den native navigation er blokeret, før callback'en kaldes.
- Navngivet eksport `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: overtager en forudrenderet `.NavMenu`. `pop_dom` er som standard sidens rodnod; returnerer en afinstallationsfunktion. Hvis knapper eller listen mangler, returneres en tom operationsfunktion.
