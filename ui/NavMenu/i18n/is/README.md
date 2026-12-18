# NavMenu viðbragðsvætt efsta ferðamengi

Á skjáborði birtast sjálfstæðar glerkapsúlur með leiðsögutenglum lárétt (endurnýta `.BtnP` úr `Btn`, með sömu hæð og áferð og `.BtnC` til hægri; virka liðurinn `.A` er merktur með innfelldum skugga). Þegar sjónsviðsbréidd er `<= 700px` samanfaldast sjálfkrafa að hringlaga hamburgerhnappi; smell opnar hliðarhlífina `ui/Side` með leiðsögunni, og styðjast einnig við HTML-lista af `<a>`-tenglum með stigvaxandi vatnssetningu og stöðugri vörpun.

## Notkun

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Viðskiptavélarvörpun
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Heimasíða', '/zh/', true],
    ['Handbók', '/zh/doc/dev', false],
    ['Íhlutir', '/zh/ui/', false]
  ],
  document.body
)

// Stigvaxandi vatnsetning SSG-stöðugar HTML (varðveitir SEO-beinútkomu <a>-merkingar)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Eiginleikar

- Á skjáborði deila `.NavList > .NavLink.BtnP` og `.NavDrawer > .NavLink` í hliðarhlífunni á farsímum sömu ástandi.
- Á skjáborði fást allir tengillstílar beint úr `.BtnP`, án viðbótarramma. Vinstri jaðri þeirra liggur í einni línu við síðuefnið `.PageW` og því þarf enga neikvæða jaðarbrellu til að bæta upp.
- Styður SSG-forsýningu með beinni útkomu og vefviðskiptavélarvörpun
