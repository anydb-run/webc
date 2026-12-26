# VirtualList Wirtualna lista

W połączeniu z `Scroll` renderuje długie listy w zakresie widocznych elementów, obsługując przełamywanie wierszy oraz siatki o równej wysokości. Przykład demonstracyjny zawiera dziesięć tysięcy rekordów.

`VirtualList(view, list, estimate, render, grid = false)` zwraca `{ init, reveal, unmount }`.

- `view` przyjmuje `scrollView(inner)`, a `list` to element zawierający opcje — zazwyczaj jest to `inner`.
- `estimate` to szacowana wysokość wiersza w pikselach, bez uwzględnienia odstępów siatki. W przypadku wielokolumnowej siatki należy przekazać `grid = true`.
- `render(start, end)` synchronicznie aktualizuje bezpośrednie elementy podrzędne; zakres obejmuje początek, ale nie koniec. Przy kliknięciu należy dodać `start` do lokalnego indeksu.
- `init(count)` resetuje pozycję po zmianie danych. Przy maksymalnie 32 elementach renderowane są wszystkie naraz.
- `reveal(index, block)` przewija do podanego elementu; domyślnie przesuwa tylko niezbędną odległość, można też przekazać `'center'`, aby wyśrodkować element.
- `unmount()` usuwa nasłuchiwanie i przywraca style zastępcze; elementy podrzędne listy są zarządzane przez stronę wywołującą.
