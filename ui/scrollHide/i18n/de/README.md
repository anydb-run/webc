# Beim Herunterscrollen ausblenden, beim Hochscrollen einblenden

Die Scrollrichtung des Containers überwachen und mit einer Debounce-Schwelle das Einklappen bzw. Einblenden der Navigationsleiste oder der schwebenden Werkzeugleiste auslösen.

## Wichtige Punkte zur Anbindung

Die erforderlichen Parameter sind der Scroll-Container und `onChange(hidden, floated)`. `offset` legt fest, ab welcher Position das Element zu schweben beginnt, und `delta` bestimmt, wie weit gescrollt werden muss, bevor sich die Sichtbarkeit ändert. Der Callback wird nur ausgelöst, wenn sich der Zustand ändert. Beim Verlassen der Seite wird die zurückgegebene Entbindungs-Funktion aufgerufen.

## Anwendungsbeispiel

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parameter und Rückgabewerte

- `scroll_view`: Container-Element für Scroll-Event-Listener
- `onChange(hide)`: Callback bei Zustandsänderung; beim Herunterscrollen wird `true` übergeben zum Ausblenden, beim Hochscrollen `false` zum Einblenden
- `offset = 48`: Oberer Sicherheits-Schwellenwert; bleibt stets sichtbar, solange die Scroll-Distanz diesen Wert nicht überschreitet
- `delta = 6`: Schwellenwert für die Entprellung; filtert kleine Schwankungen, um häufiges Flackern zu vermeiden
- Gibt die Bereinigungsfunktion `unmount()` zurück, die zum Trennen des Scroll-Event-Listeners dient
