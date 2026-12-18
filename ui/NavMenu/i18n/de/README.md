# NavMenu Responsives Top-Navigation-Menü

Auf dem Desktop werden unabhängige, gläserne Kapsel-Navigationslinks horizontal angezeigt (Wiederverwendung von `.BtnP` aus `Btn`, in Höhe und Materialität identisch mit dem rechten `.BtnC`; das aktive Element `.A` wird durch einen eingefassten Schatten gekennzeichnet). Bei einer Viewport-Breite von `<= 700px` werden sie automatisch in einen runden Hamburger-Button zusammengeklappt, der beim Tippen die seitliche Schubladennavigation `ui/Side` öffnet. Gleichzeitig wird eine Liste von HTML-`<a>`-Links unterstützt, die per progressiver Hydration statisch gerendert wird.

## Verwendung

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-Seiten-Rendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Startseite', '/zh/', true],
    ['Dokumentation', '/zh/doc/dev', false],
    ['Komponenten', '/zh/ui/', false]
  ],
  document.body
)

// SSG statisches HTML mit progressiver Hydration (SEO-taugliche <a>-Tags werden direkt ausgegeben)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Merkmale

- Die Desktop-Komponente `.NavList > .NavLink.BtnP` und die mobile Schublade `.NavDrawer > .NavLink` teilen sich denselben Zustand.
- Das Link-Styling auf dem Desktop leitet sich vollständig von `.BtnP` ab, ohne zusätzlichen äußeren Rahmen. Der linke Rand ist mit dem Seiteninhalt `.PageW` bündig, sodass keine Kompensation durch negative Margen erforderlich ist.
- Unterstützt SSG-Prerendering mit direkter Ausgabe sowie Client-Side-Rendering im Web
