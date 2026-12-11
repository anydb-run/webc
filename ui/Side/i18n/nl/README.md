# Side Zijladepaneel

Uitschuifbare zijladecomponent in glaslook, met ingebouwde `ui/Scroll` virtuele scrolling, sluiten via masker, Esc-sneltoets en sluiten via veeggebaar op mobiel.

## Gebruik

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Lade-inhoud'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameters

- `dom`: de oudercontainer waaraan het lade-element wordt gemonteerd
- `side`: de uitschuifrichting, optioneel `'left'` (standaard), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: callback voor het renderen van de inhoud; kan een opruimfunctie retourneren
- `onClose`: callback die wordt aangeroepen bij het sluiten

Retourneert `{ open, close, toggle, isOpen, body, sync, unmount }`.
