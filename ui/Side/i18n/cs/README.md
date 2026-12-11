# Side – boční zásuvný panel

Komponenta boční zásuvky s glassmorphismovým designem a vysouvacím mechanismem. Integrované virtuální posouvání `ui/Scroll`, zavírání maskou, klávesová zkratka Esc a gesta přejetí pro zavření na mobilních zařízeních.

## Použití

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

## Parametry

- `dom`: Rodičovský kontejner pro připojení uzlu zásuvky
- `side`: Směr vysouvání, volitelné hodnoty `'left'` (výchozí), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: Zpětné volání pro vykreslení obsahu, může vrátit funkci pro vyčištění
- `onClose`: Zpětné volání spuštěné při zavření

Vrací `{ open, close, toggle, isOpen, body, sync, unmount }`.
