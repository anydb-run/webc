# Side Bočný panel zásuvky

Bočný vysúvací panel zásuvky so skleneným efektom, s integrovaným virtuálnym posúvaním `ui/Scroll`, zatváraním prekryvom, klávesovou skratkou Esc a zatváraním posuvným dotykovým gestom na mobilných zariadeniach.

## Použitie

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Obsah zásuvky'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametre

- `dom`: rodičovský kontajner, do ktorého sa pripojí uzol zásuvky
- `side`: smer vysúvania, povolené hodnoty sú `'left'` (predvolená), `'right'`, `'top'` a `'bottom'`
- `render(body, close)`: spätné volanie na vykreslenie obsahu, ktoré môže vrátiť funkciu na vyčistenie
- `onClose`: spätné volanie spustené pri zatvorení

Vracia `{ open, close, toggle, isOpen, body, sync, unmount }`.
