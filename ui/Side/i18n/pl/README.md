# Side – boczna szuflada

Komponent bocznej szuflady wysuwanej z efektem szkła (glassmorphism), z wbudowanym wirtualnym przewijaniem `ui/Scroll`, zamykaniem przez maskę, skrótem klawiszowym Esc oraz gestem przesunięcia na urządzeniach mobilnych.

## Kluczowe punkty integracji

Przekaż hosta oraz `render(body, close)` w celu utworzenia szuflady, a następnie wywołaj `open()`, aby ją wyświetlić. `close()` ukrywa szufladę, zachowując jej zawartość, a opcjonalna funkcja `onClose()` jest wykonywana w tym samym czasie. Aby trwale usunąć szufladę, wywołaj `unmount()`, co jednocześnie uruchomi logikę czyszczącą zwróconą przez funkcję renderującą zawartość.

## Użycie

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Treść szuflady'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametry

- `dom`: kontener nadrzędny, do którego przypinany jest węzeł szuflady
- `render(body, close)`: funkcja zwrotna do renderowania treści, może zwracać funkcję czyszczącą
- `side`: kierunek wysuwania, dostępne wartości: `'left'` (domyślnie), `'right'`, `'top'`, `'bottom'`
- `onClose`: funkcja zwrotna wywoływana przy zamykaniu

Zwraca `{ open, close, toggle, isOpen, body, sync, unmount }`.
