# Lekki natywny selektor rozwijany

Lekka kontrolka rozwijana z przezroczystym natywnym elementem `select` nałożonym na neutralną etykietę o szklanym wyglądzie, zapewniająca natywne wyskakujące menu zarówno na komputerach, jak i urządzeniach mobilnych.

## Przykład użycia

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametry i wartości zwracane

- `dom`: węzeł hosta, do którego montowany jest komponent
- `opt_li`: lista opcji; obsługiwana jest tablica ciągów znaków lub tablica dwuwymiarowa `[value, label]`
- `val`: domyślnie wybrana wartość
- `onChange(val)`: funkcja zwrotna wywoływana po zmianie wybranej opcji
- Zwraca `[setVal, getVal, unmount]`: funkcje do ustawiania i pobierania wartości oraz odmontowywania komponentu i czyszczenia zasobów
