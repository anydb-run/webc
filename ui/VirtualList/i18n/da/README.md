# VirtualList virtuel liste

Kombineres med `Scroll` til at gengive lange lister inden for det synlige område, med understøttelse af linjeskift og rækker i et gitter med ens højde. Demonstrationen indeholder ti tusind poster.

`VirtualList(view, list, estimate, render, grid = false)` returnerer `{ init, reveal, unmount }`.

- `view` modtager `scrollView(inner)`, og `list` er det element, der rummer valgmulighederne, som regel netop `inner`.
- `estimate` er den estimerede højde for hver række i pixel, eksklusiv afstand mellem gitterelementer. Angiv `grid = true` for et gitter med flere kolonner.
- `render(start, end)` opdaterer synkront de direkte underordnede elementer; omfanget inkluderer startpositionen, men ikke slutpositionen. Ved klik skal det lokale indeks lægges sammen med `start`.
- `init(count)` nulstiller positionen efter ændret data. Ved højst 32 elementer gengives de alle direkte.
- `reveal(index, block)` flytter til den angivne post. Standardadferden er kun at rulle den nødvendige afstand, men man kan også angive `'center'` for at centrere.
- `unmount()` fjerner lytterne og gendanner pladsholderstilene. De underordnede listeelementer administreres af den kaldende part.
