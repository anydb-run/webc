# Ocena stanu wprowadzania danych z klawiatury i wyzwalanie funkcji dostępności

Udostępnia mechanizm sprawdzania, czy element jest edytowalny, oraz powiązanie z aktywacją za pomocą klawiszy Enter / Space, przeznaczony do użytku z niestandardowymi przyciskami i globalnymi skrótami klawiszowymi.

## Przykłady użycia

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Eksportowane interfejsy

- `isEditable(el)`：określa, czy dany węzeł to `INPUT`, `TEXTAREA`, `SELECT` czy obszar edytowalny
- `onKeyTap(el, fn)`：powiązuje z węzłem niebędącym natywnym przyciskiem wyzwalanie akcji za pomocą klawiszy `Enter` i `Space`, zwracając funkcję do rozłączenia powiązania
