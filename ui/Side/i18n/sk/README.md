# Side Bočný panel zásuvky

Bočný vysúvací panel zásuvky so skleneným efektom, s integrovaným virtuálnym posúvaním `ui/Scroll`, zatváraním prekryvom, klávesovou skratkou Esc a zatváraním posuvným dotykovým gestom na mobilných zariadeniach.

## Kľúčové body napojenia

Prepewnite hostiteľa a `render(body, close)` na vytvorenie zásuvky a zavolajte `open()` na jej zobrazenie. `close()` skryje zásuvku, no zachová jej obsah; prípadný `onClose()` sa následne spustí. Pri trvalom odstránení zavolajte `unmount()`, čím sa spustí aj čistiaca logika vrátená funkciou na vykreslenie obsahu.

## Použitie

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Obsah zásuvky'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametre

- `dom`: rodičovský kontajner, do ktorého sa pripojí uzol zásuvky
- `render(body, close)`: spätné volanie na vykreslenie obsahu, ktoré môže vrátiť funkciu na vyčistenie
- `side`: smer vysúvania, povolené hodnoty sú `'left'` (predvolená), `'right'`, `'top'` a `'bottom'`
- `onClose`: spätné volanie spustené pri zatvorení

Vracia `{ open, close, toggle, isOpen, body, sync, unmount }`.
