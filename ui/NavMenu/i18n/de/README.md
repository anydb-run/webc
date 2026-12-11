# NavMenu Responsives Top-Navigation-Menü

Im Desktop-Layout werden die Glas-Kapsel-Navigationselemente horizontal angezeigt (der aktuell aktive Eintrag verfügt über einen Doppelrahmen-Highlight `.A`); bei einer Viewport-Breite von `<= 700px` faltet sich die Leiste automatisch zu einer runden Burger-Schaltfläche zusammen. Ein Klick öffnet das `ui/Side`-Seitenschieber-Menü. Gleichzeitig wird eine statisch gerenderte HTML-`<a>`-Linkliste mit progressiver Hydration unterstützt.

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

- Die Desktop-Elemente `.NavList > .NavLink` und die Mobile-Drawer-Elemente `.NavDrawer > .NavLink` teilen sich denselben Zustand
- Der aktive Zustand `.A` nutzt Glas-Kunst mit einer `3px double`-Doppelrahmen-Optik
- Unterstützt SSG-Prerendering mit direkter Ausgabe sowie Client-Side-Rendering im Web
