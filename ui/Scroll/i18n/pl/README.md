# Lekki wirtualny kontener nakładanego paska przewijania

Ukrywa natywny pasek przewijania i rysuje unoszone suwaki przeciągania w obu osiach.

## Przykład użycia

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny o ustalonym wierszku lub szerokości
- `axis`: kierunek przewijania, `'v'` (pionowy) lub `'h'` (poziomy)
- cls: Dodatkowa nazwa klasy stylu
- Zwraca `[inner, sync, unmount]`: kontener zawartości, funkcja przeliczania rozmiaru oraz funkcja niszczenia
