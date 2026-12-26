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

- `hook(replay = false)` zwraca `[on, emit]`. Przy powtarzalnym subskrybowaniu tego samego wywołania zwrotnego rejestrowane jest ono tylko raz. Po włączeniu `replay` nowi subskrybenci natychmiast otrzymują parametry z ostatniego wywołania
- `val(init)`: Tworzy responsywną wartość i zwraca `[get, set, sub]`, a gdy wartość się nie zmienia, powiadomienia są automatycznie pomijane za pomocą `Object.is`
- `calc(dep_li, fn)`: Oblicza wartość pochodną na podstawie listy sygnałów zależnych, zwraca `[get, unmount, sub]`
- `bind(src, fn)`: Natychmiastowo wykonuje raz funkcję zwrotną i subskrybuje zmiany, zwracając funkcję do odsubskrybowania

## Rejestracja i odwoływanie opcjonalnych wywołań zwrotnych

`setter(apply)` tworzy funkcję rejestrującą dla pojedynczej opcji lub grupy wywołań zwrotnych zastępowanych razem, na przykład `let onError` oraz `const setOnError = setter((fn) => (onError = fn))`. Wywołanie `setOnError(fn)` zwraca funkcję odwołującą bieżącą rejestrację. Przy ponownym ustawieniu tej samej funkcji stara funkcja odwołująca nie usuwa nowej rejestracji. `setOnError(null)` czyści wywołanie zwrotne. W przypadku rejestracji z wieloma parametrami `apply` odbiera je w oryginalnej kolejności, a podczas odwoływania czyszczona jest cała grupa.

## Opcje dla pojedynczego wywołania

`optionsNew(define, defaults)` tworzy niezależne opcje dla każdego wywołania. `define(update)` zwraca zestaw nazwanych metod ustawień; `update` aktualizuje bieżącą instancję i zwraca ją. Przykłady użycia: [renderowanie Markdown](https://webc.site/zh/ui/markdown).

## Rozgłaszanie między kartami

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` wykorzystuje natywny w przeglądarce `BroadcastChannel`. `post(data)` wysyła wiadomość do innych instancji w kanale o tej samej nazwie i z tego samego źródła. Bieżąca instancja nie odbiera wiadomości wysłanych przez siebie. `on(fn)` zwraca funkcję odłączającą, `close()` zamyka kanał.
