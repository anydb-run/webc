# Side Seiten-Schublade-Panel

Glasmorphismus-Slide-out-Seiten-Drawer mit integriertem `ui/Scroll`-virtuellem Scrollen, Schließen über die Maske, Esc-Tastenkürzel und Schließen per Wischgeste auf mobilen Geräten.

## Verwendung

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Inhalt der Schublade'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameter

- `dom`: Übergeordnetes Container-Element, an das das Schubladen-Element angehängt wird
- `side`: Ausfahrrichtung, wählbar sind `'left'` (Standard), `'right'`, `'top'` und `'bottom'`
- `render(body, close)`: Callback für die Inhaltsdarstellung, der eine Bereinigungsfunktion zurückgeben kann
- `onClose`: Callback, der beim Schließen ausgelöst wird

Gibt `{ open, close, toggle, isOpen, body, sync, unmount }` zurück.
