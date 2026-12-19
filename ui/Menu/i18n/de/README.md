# Anhaftendes, matter Seitenleisten-Navigationsmenü

Nahtloses Decken-Seitennavigationspanel aus flüssigem Glas (ohne äußeren Schatten), das sich über `var(--nav-top, 68px)` reibungslos mit der oberen Navigationsleiste ein- und ausblendet, die Positionierung steuert und die Höhe des sichtbaren Bereichs begrenzt. Es verfügt über eine integrierte Titel-Trennlinie, mehrstufige Einrückungen (`.L3`) sowie einen blauen linken Indikationsbalken für den aktuellen Zustand und unterstützt dynamisches CSR-Rendering sowie progressive Hydratation bei SSG.

## Wichtige Punkte zur Anbindung

Übergeben Sie eine `[label, href, active, level]`-Liste, um das native Verhalten der Links beizubehalten. Für interne Navigation übergeben Sie `onPick(href, index, label)`; das ausgewählte Element wird zuerst aktualisiert. Ein bestehendes statisches Menü kann direkt über `menuHydrate` gebunden werden. Rufen Sie beim Entfernen die entsprechende Bereinigungsfunktion auf.

## Anwendungsbeispiel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentation', [
  ['Schnelleinstieg', '#start', true],
  ['Verzeichnisstruktur', '#tree', false, 3]
])

// Progressives Hydration-Rendering des statischen DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameter und Exporte

- `Menu(dom, onPick = null, cls = '')` bindet die Seitenleiste an und gibt `{ root, init, setActive, unmount }` zurück. `cls` wird an den Klassennamen des Wurzelelements angehängt.
- `init(title, item_li)` aktualisiert synchron den Titel und die Linkliste. Jedes Element hat die Form `[label, href, active?, level?]`. Ist `level` größer als 2, werden Einrückungsklassen wie `.L3` verwendet; andernfalls wird das Element als oberste Ebene behandelt. Ein leerer Titel verbirgt die Titelleiste.
- `setActive(indexOrHref)` aktualisiert das aktuelle Element anhand des nullbasierten Index oder der Linkadresse und scrollt es in den sichtbaren Bereich.
- Wird `onPick(href, index, label)` übergeben, wird vor dem Klick auf einen Link das aktuelle Element aktualisiert, der native Sprung unterbunden und der Callback aufgerufen. Nach dem Callback entscheidet die Anwendung über die Navigation.
- Benannter Export `menuHydrate(root, onPick = null)`: Übernimmt direkt einen vorgefertigten `.Menu`-Knoten und gibt `[setActive, unmount]` zurück. Fehlt dem Knoten `.MenuList`, werden leere Operationsfunktionen zurückgegeben.
