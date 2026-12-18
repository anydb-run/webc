# Śledzenie podświetlania kotwic podczas przewijania

Lekki, czysto JS-owy nasłuchiwacz przewijania, który w czasie rzeczywistym oblicza indeks aktualnie odczytywanego nagłówka w widoku lub kontenerze przewijanym, sterując automatycznym podświetlaniem spisu treści w pasku bocznym; udostępnia również narzędzie do automatycznego skanowania nagłówków `spyScan`.

## Przykład użycia

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametry i eksporty

- Domyślnie eksportuje `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` jest stałym tablicą elementów, nasłuchuje zdarzenia przewijania `scroll_view`, a przy zmianie indeksu pasującego elementu wywołuje `onActive(idx, el)`, zwracając funkcję czyszczącą `unmount()`
- Eksport nazwany `spyScan(container, sel = 'h2[id], h3[id]')`: skanuje elementy nagłówków z atrybutem `id` w podanym kontenerze i zwraca `[[id, text, level, el], ...]`
