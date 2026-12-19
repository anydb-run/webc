# NavMenu Responsives Top-Navigation-Menü

Die Desktop-Ansicht zeigt die voneinander unabhängigen Glas-Kapsel-Navigationselemente horizontal an (wiederverwendet `.BtnP` von `Btn`, mit gleicher Höhe und Optik wie `.BtnC` auf der rechten Seite; der aktuelle Eintrag `.A` wird durch einen Einschnittschatten hervorgehoben). Bei einer Viewport-Breite von `<= 700px` wird die Navigation automatisch in einen runden Hamburger-Button umgeklappt; beim ersten Klick wird die `ui/Side`-Seitenladen-Navigation bedarfsgeladen. Gleichzeitig werden statisch gerenderte HTML-`<a>`-Linklisten mit progressiver Hydratation unterstützt.

## Integrationsschwerpunkte

Aufruf von `NavMenu(dom, pop_dom?, onPick?)` zum Einhängen; gibt `[init, setActive, unmount]` zurück. `init(items, active?)` setzt Linkliste und aktive Seite gleichzeitig; jeder Eintrag benötigt nur `[label, href]`. Die aktive Seite kann als Linkadresse oder nullbasierte Indexzahl übergeben werden; bei Weglassung wird die vorherige Auswahl beibehalten. Zur reinen Umschaltung der aktiven Seite `setActive(key)` verwenden.

Desktop-Navigation und mobiler Drawer teilen sich den optionalen Callback `onPick(href, index, label)`; ein Rückgabewert ist nicht erforderlich. Wird ein Callback übergeben, übernimmt die App die Navigation. Für statische Navigation `navMenuHydrate` aufrufen, um bestehende Links zu binden; beim Aushängen die zurückgegebene Bereinigungsfunktion aufrufen.

## Verwendung

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Client-Seiten-Rendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Startseite', '/zh/'],
  ['Dokumentation', '/zh/doc/dev'],
  ['Komponenten', '/zh/ui/']
], '/zh/')

// SSG statisches HTML mit progressiver Hydration (SEO-taugliche <a>-Tags werden direkt ausgegeben)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Merkmale

- Die Desktop-Komponente `.NavList > .NavLink.BtnP` und die mobile Schublade `.NavDrawer > .NavLink` teilen sich denselben Zustand.
- Das Link-Styling auf dem Desktop leitet sich vollständig von `.BtnP` ab, ohne zusätzlichen äußeren Rahmen. Der linke Rand ist mit dem Seiteninhalt `.PageW` bündig, sodass keine Kompensation durch negative Margen erforderlich ist.
- Unterstützt SSG-Prerendering mit direkter Ausgabe sowie Client-Side-Rendering im Web

## Parameter und Exports

- Standard-Export `NavMenu(dom, pop_dom = null, onPick = null)`, gibt `[init, setActive, unmount]` zurück. `pop_dom` ist der Einhäng-Container für den mobilen Drawer; bei Weglassung wird der Stammknoten des Menüs verwendet.
- `init(items, active = vorherige Auswahl)` setzt die Linkliste und den aktuellen Eintrag. Jeder Eintrag ist `[label, href]`; `active` kann eine Linkadresse oder eine nullbasierte Indexzahl sein.
- `setActive(indexOrHref)` aktualisiert den aktuellen Eintrag und klappt den mobilen Drawer ein. `onPick(href, index, label)` wird bei Klicks auf Desktop oder Drawer ausgelöst; vor der Auslösung ist der aktuelle Eintrag bereits aktualisiert und die native Weiterleitung unterbunden.
- Benannter Export `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: übernimmt die vorgerenderte `.NavMenu`; `pop_dom` ist standardmäßig der Stammknoten der Seite; gibt eine Aushängfunktion zurück. Fehlt der Button oder die Liste, wird eine No-Op-Funktion zurückgegeben.
