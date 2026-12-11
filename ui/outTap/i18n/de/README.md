# Klick außerhalb eines Elements abfangen

Überwacht die Klick-Events auf der Seite und löst den Callback aus, wenn der Klick nicht innerhalb des angegebenen Wurzelknotens erfolgt. Geeignet zum Schließen von Overlays und Dropdown-Menüs.

## Verwendungsbeispiel

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parameter und Rückgabewert

- `root`: Grenzknoten des Containers; Klicks im Inneren lösen den Callback nicht aus
- `fn(event)`: Callback-Funktion, die bei einem Klick außerhalb des Elements ausgelöst wird
- Gibt eine Bereinigungsfunktion zurück, mit der der globale Klick-Listener entfernt wird.
