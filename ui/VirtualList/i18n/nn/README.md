# VirtualList virtuell liste

Brukast saman med `Scroll` for å rendera lange lister innanfor det synlege området. Støttar linjeskift og rekkjer med jamn høgd. Demonstrasjonen omfattar ti tusen postar.

`VirtualList(view, list, estimate, render, grid = false)` returnerer `{ init, reveal, unmount }`.

- `view` får tilført `scrollView(inner)`, og `list` er elementet som rommar vala, vanlegvis nettopp `inner`.
- `estimate` er den estimerte høgdene til kvar rad i pikslar, utan avstand mellom rutene. For fleire kolonnar i rutenett sender du med `grid = true`.
- `render(start, end)` oppdaterer dei direkte underorda synkront. Området omfattar startpunktet, men ikkje sluttpunktet. Ved klikk må den lokale rekkjefølgja leggjast saman med `start`.
- `init(count)` nullstiller posisjonen etter at dataa har endra seg. Ved høgst 32 element blir alle rendera direkte.
- `reveal(index, block)` flyttar til den oppgitte posten. Som standard blir det berre rulla så mykje som nødvendig, men du kan òg sende med `'center'` for å sentrera han.
- `unmount()` fjernar lyttarane og gjenopprettar plasshaldarstilen. Underorda i lista blir handterte av den som kallar funksjonen.
