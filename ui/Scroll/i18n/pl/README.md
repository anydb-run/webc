# Lekki wirtualny kontener nakładanego paska przewijania

Ukrywa natywny pasek przewijania i rysuje unoszone suwaki przeciągania w obu osiach.

## Kluczowe punkty integracji

Najpierw zarezerwuj dla elementu nadrzędnego przewijalny wymiar (wysokość lub szerokość), a następnie przypisz podtreść do zwróconego `inner`. Po asynchronicznym wstawieniu lub usunięciu treści oraz po zmianie stanu z ukrytego na widoczny wywołaj `sync()`, aby zaktualizować pasek przewijania. Przed odinstalowaniem najpierw wyczyść podtreść, a następnie wywołaj `unmount()`.

## Przykład użycia

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny o ustalonym wierszku lub szerokości
- `axis`: kierunek przewijania, `'v'` (pionowy) lub `'h'` (poziomy)
- `cls` to nazwa dodatkowej klasy stylów. W przypadku list pionowych o zmiennej wysokości (np. rozwijanych menu) można użyć `Scroll(container, 'v', 'Fit')` i ustawić `max-height` na węźle głównym komponentu przewijania `.Scroll.V.Fit`. Gdy treści jest niewiele, wysokość dopasowuje się do zawartości; po przekroczeniu limitu automatycznie uwalniane jest miejsce na pasek przewijania.
- Zwraca `[inner, sync, unmount]`: kontener zawartości, funkcja przeliczania rozmiaru oraz funkcja niszczenia
- Aby nasłuchiwać przewijania, lokalizować pozycję lub resetować stan, użyj eksportu nazwanego `scrollView(inner)`, aby uzyskać rzeczywisty węzeł przewijania.
