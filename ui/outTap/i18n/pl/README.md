# Nasłuchiwanie kliknięć poza elementem

Nasłuchuje zdarzenie kliknięcia na stronie; wywołuje funkcję zwrotną, gdy kliknięcie nie następuje wewnątrz określonego węzła głównego. Przydatne do zwijania warstw nakładkowych i rozwijanych menu.

## Kluczowe punkty integracji

Przekaż chroniony węzeł główny oraz `fn(event)`. Kliknięcia w tym węźle i jego podwęzłach będą ignorowane. Po zamknięciu warstwy nakładkowej wywołaj zwróconą funkcję odłączającą, a przy ponownym otwarciu przypnij ją ponownie, aby ukryta warstwa nakładkowa nie reagowała nadal na kliknięcia.

## Przykład użycia

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametry i zwracane wartości

- `root`: węzeł kontenera ograniczający granice; kliknięcia w jego wnętrzu nie wywołują funkcji zwrotnej
- `fn(event)`: funkcja zwrotna wywoływana po kliknięciu w obszarze zewnętrznym
- Zwraca funkcję czyszczącą służącą do usunięcia globalnego nasłuchiwania kliknięć
