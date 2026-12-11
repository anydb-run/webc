# Side – boczna szuflada

Komponent bocznej szuflady wysuwanej z efektem szkła (glassmorphism), z wbudowanym wirtualnym przewijaniem `ui/Scroll`, zamykaniem przez maskę, skrótem klawiszowym Esc oraz gestem przesunięcia na urządzeniach mobilnych.

## Użycie

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Treść szuflady'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametry

- `dom`: kontener nadrzędny, do którego przypinany jest węzeł szuflady
- `side`: kierunek wysuwania, dostępne wartości: `'left'` (domyślnie), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: funkcja zwrotna do renderowania treści, może zwracać funkcję czyszczącą
- `onClose`: funkcja zwrotna wywoływana przy zamykaniu

Zwraca `{ open, close, toggle, isOpen, body, sync, unmount }`.
