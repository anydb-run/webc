# Side Zijladepaneel

Uitschuifbare zijladecomponent in glaslook, met ingebouwde `ui/Scroll` virtuele scrolling, sluiten via masker, Esc-sneltoets en sluiten via veeggebaar op mobiel.

## Belangrijke integratiepunten

Geef de host en `render(body, close)` door om een lade te creëren. Roep `open()` aan om deze weer te geven. `close()` verbergt de lade en behoudt de inhoud; de optionele `onClose()` wordt vervolgens uitgevoerd. Voor permanente verwijdering roep `unmount()` aan, waarbij ook de opruimlogica wordt uitgevoerd die door de renderfunctie van de inhoud wordt geretourneerd.

## Gebruik

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Lade-inhoud'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parameters

- `dom`: de oudercontainer waaraan het lade-element wordt gemonteerd
- `render(body, close)`: callback voor het renderen van de inhoud; kan een opruimfunctie retourneren
- `side`: de uitschuifrichting, optioneel `'left'` (standaard), `'right'`, `'top'`, `'bottom'`
- `onClose`: callback die wordt aangeroepen bij het sluiten

Retourneert `{ open, close, toggle, isOpen, body, sync, unmount }`.
