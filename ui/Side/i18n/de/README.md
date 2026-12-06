# Side Seiten-Schublade-Panel

Glasmorphie-basierte ausfahrbare Seiten-Schubladen-Komponente mit integrierter virtueller Scroll-Funktion über `ui/Scroll`, Schließen per Maske, Esc-Tastenkombination sowie per Wischgeste auf Mobilgeräten. Unterstützt sowohl Web als auch Lynx.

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
