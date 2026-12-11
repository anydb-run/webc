# Side sideudtrækspanel

Glasmorfisk glide-ud sideudtrækskomponent med indbygget virtuel scrolling via `ui/Scroll`, maske-lukning, Esc-genvejstast og glidegestus-lukning på mobil.

## Brug

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Indhold i sidepanelet'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametre

- `dom`: Forældrekontaineren, som udtrækspanelets node monteres på
- `side`: Glide-ud-retning; mulige værdier: `'left'` (standard), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Gengivelses-tilbagekaldsfunktion for indhold; kan returnere en oprydning-funktion
- `onClose`: Tilbagekaldsfunktion, der udløses ved lukning

Returnerer `{ open, close, toggle, isOpen, body, sync, unmount }`.
