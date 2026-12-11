# Minimalistyczny responsywny kontener wartości i subskrypcje pochodne

Kontener sygnałów responsywnych oparty wyłącznie na czystych funkcjach, bez zależności, oferujący kontener stanu, obliczenia pochodne oraz powiązania efektów ubocznych.

## Przykłady użycia

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Eksportowane interfejsy

- `hook(replay = false)`：Tworzy modułową szynę subskrypcji opartą na `Set` `[on, emit]`; po włączeniu `replay` późniejsi subskrybenci natychmiast otrzymują parametry z ostatniego wyzwolenia
- `val(init)`: Tworzy responsywną wartość i zwraca `[get, set, sub]`, a gdy wartość się nie zmienia, powiadomienia są automatycznie pomijane za pomocą `Object.is`
- `calc(dep_li, fn)`: Oblicza wartość pochodną na podstawie listy sygnałów zależnych, zwraca `[get, unmount, sub]`
- `bind(src, fn)`: Natychmiastowo wykonuje raz funkcję zwrotną i subskrybuje zmiany, zwracając funkcję do odsubskrybowania
