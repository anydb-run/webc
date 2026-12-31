# VirtualList virtuell lista

Används tillsammans med `Scroll` för att rendera långa listor inom det synliga området, med stöd för radbrytning och rader i ett rutnät med lika höjd. Demonstrationen innehåller tiotusen poster.

`VirtualList(view, list, estimate, render, grid = false)` returnerar `{ init, reveal, unmount }`.

- `view` tar emot `scrollView(inner)`, och `list` är elementet som innehåller alternativen, vanligtvis just `inner`.
- `estimate` är den uppskattade höjden per rad i pixlar, exklusive avstånd mellan rutnätsrader. För flerkolumnsrutnät, skicka med `grid = true`.
- `render(start, end)` uppdaterar synkront de direkta underorden; intervallet inkluderar startpunkten men exkluderar slutpunkten. Vid klick måste det lokala ordningstalet adderas med `start`.
- `init(count)` återställer positionen när datan ändras. Vid högst 32 poster renderas alla direkt.
- `reveal(index, block)` flyttar till den angivna posten. Som standard rullas endast den nödvändiga sträckan, men du kan också skicka med `'center'` för att centrera den.
- `unmount()` avbryter lyssnandet och återställer platshållarstilen; listans underord hanteras av anroparen.
