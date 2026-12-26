# Side Seiten-Schublade-Panel

Glasmorphismus-Slide-out-Seiten-Drawer mit integriertem `ui/Scroll`-virtuellem Scrollen, Schließen über die Maske, Esc-Tastenkürzel und Schließen per Wischgeste auf mobilen Geräten.

## Wichtige Integrationspunkte

Übergeben Sie den Host und `render(body, close)`, um die Drawer zu erstellen, und rufen Sie `open()` auf, um sie anzuzeigen. `close()` blendet die Drawer aus und behält den Inhalt; die optionale `onClose()` wird daraufhin ausgeführt. Für eine dauerhafte Entfernung rufen Sie `unmount()` auf, wodurch zugleich die von der Content-Render-Funktion zurückgegebene Aufräumlogik ausgeführt wird.

## Verwendung

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Inhalt der Schublade'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameter

- `dom`: Übergeordnetes Container-Element, an das das Schubladen-Element angehängt wird
- `render(body, close)`: Callback für die Inhaltsdarstellung, der eine Bereinigungsfunktion zurückgeben kann
- `side`: Ausfahrrichtung, wählbar sind `'left'` (Standard), `'right'`, `'top'` und `'bottom'`
- `onClose`: Callback, der beim Schließen ausgelöst wird

Gibt `{ open, close, toggle, isOpen, body, sync, unmount }` zurück.
