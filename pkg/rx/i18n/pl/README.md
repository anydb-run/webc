# @webc.site/rx

Lekka biblioteka prymitywów reaktywnych dla komponentów funkcjonalnych, oparta na zwracaniu tablic zamiast instancji klas.

Zapewnia pojemnik zmiennego stanu `val`, wartość wyprowadzoną z wielu źródeł `calc` oraz wiązanie efektów ubocznych `bind` – cała paczka ma zaledwie 30 linijek i nie ma zewnętrznych zależności.

## Użycie

Przykład pochodzi z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Utworzenie wartości reaktywnej [funkcja odczytu, funkcja zapisu, funkcja subskrypcji] i obliczanej wartości wyprowadzonej
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Aktualizacja stanu źródłowego automatycznie wywołuje przeliczenie wartości wyprowadzonych i wywołania zwrotne wiązania
countSet(3)

// Wyczyszczenie wiązań efektów ubocznych i nasłuchiwaczy wartości wyprowadzonych
unBind()
stopCalc()
```

## Interfejs

### val

`val(init)` tworzy pojemnik stanu i zwraca trójkę `[get, set, sub]`:

- `get()`: odczytuje bieżącą wartość stanu
- `set(next)`: deduplikuje porównanie przez `Object.is`; przy zmianie wartości powiadamia wszystkich subskrybentów i zwraca nową wartość
- `sub(fn)`: rejestruje wywołanie zwrotne zmiany `fn(cur)`, zwraca funkcję anuluwania subskrypcji `() => boolean`

### calc

`calc(dep_li, fn)` wyprowadza wartość reaktywną tylko do odczytu na podstawie tablicy źródeł zależności, zwraca trójkę `[get, stop, sub]`:

- `dep_li`: lista stanów zależnych, każdy element to źródło reaktywne w formacie `[get, ..., sub]`
- `fn(...values)`: funkcja czysta przyjmująca bieżące wartości poszczególnych zależności i obliczająca wynik wyprowadzony
- `stop()`: jednorazowo anuluje subskrypcję wszystkich zależności źródłowych, można wywołać przy odpięciu komponentu

### bind

`bind(src, fn)` natychmiast wywołuje `fn(src[0]())` raz z bieżącą wartością, a następnie subskrybuje kolejne zmiany.

Zwraca funkcję anuluwania subskrypcji, bezpośrednio skomponowalną z procesem czyszczenia `unmount()` komponentu.
