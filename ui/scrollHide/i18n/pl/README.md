# Przewijanie w dół ukrywa, przewijanie w górę pokazuje

Monitoruje kierunek przewijania kontenera i, z uwzględnieniem progu tłumienia drgań, wyzwala ukrywanie lub wyświetlanie paska nawigacji bądź pływającego paska narzędzi.

## Przykład użycia

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametry i zwracane wartości

- `scroll_view`: element kontenera z nasłuchiwaniem przewijania
- `onChange(hide)`: wywołanie zwrotne przy zmianie stanu; przy ukrywaniu przez przewijanie w dół przekazywane jest `true`, przy wyświetlaniu przez przewijanie w górę `false`
- `offset = 48`: górny próg bezpieczeństwa; pasek jest zawsze wyświetlany, gdy odległość przewinięcia nie przekracza tej wartości
- `delta = 6`: próg kroku tłumienia drgań; filtruje drobne wahania, aby uniknąć częstego migotania
- Zwraca funkcję czyszczącą `unmount()`, służącą do odłączenia nasłuchiwania przewijania
