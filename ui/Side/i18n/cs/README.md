# Side – boční zásuvný panel

Komponenta boční zásuvky s glassmorphismovým designem a vysouvacím mechanismem. Integrované virtuální posouvání `ui/Scroll`, zavírání maskou, klávesová zkratka Esc a gesta přejetí pro zavření na mobilních zařízeních.

## Klíčové body připojení

Pro vytvoření zásuvky předáte hostitele a `render(body, close)`, poté zavolejte `open()` pro zobrazení. `close()` skryje zásuvku a zachová její obsah, přičemž volitelné `onClose()` se zároveň spustí. Pro trvalé odstranění zavolejte `unmount()`, při čemž se současně provede logika čištění vrácená funkcí pro vykreslení obsahu.

## Použití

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

## Parametry

- `dom`: Rodičovský kontejner pro připojení uzlu zásuvky
- `render(body, close)`: Zpětné volání pro vykreslení obsahu, může vrátit funkci pro vyčištění
- `side`: Směr vysouvání, volitelné hodnoty `'left'` (výchozí), `'right'`, `'top'`, `'bottom'`
- `onClose`: Zpětné volání spuštěné při zavření

Vrací `{ open, close, toggle, isOpen, body, sync, unmount }`.
