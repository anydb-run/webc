# VirtualList virtuell liste

Brukes sammen med `Scroll` for å renderere lange lister innenfor det synlige området, støtter linjeskift og rader med ens høyde i gridet. Demonstrasjonen inneholder ti tusen poster.

`VirtualList(view, list, estimate, render, grid = false)` returnerer `{ init, reveal, unmount }`.

- `view` mottar `scrollView(inner)`, og `list` er elementet som rommer alternativene, vanligvis `inner`.
- `estimate` er den estimerte høyden per rad i piksler, uten avstand mellom rader i gridet. For flere kolonner i gridet settes `grid = true`.
- `render(start, end)` oppdaterer direkte underelementer synkront. Området inkluderer startpunktet, men ikke sluttpunktet. Ved klikk må den lokale indeksen økes med `start`.
- `init(count)` nullstiller posisjonen etter endringer i dataene. Ved maksimalt 32 elementer renderes alle direkte.
- `reveal(index, block)` flytter visningen til den angitte posten. Som standard rulles det bare så mye som nødvendig, men `'center'` kan også sendes inn for å sentrere posten.
- `unmount()` fjerner lyttingen og gjenoppretter plassholderstilen. Underelementene i listen håndteres av anropssiden.
