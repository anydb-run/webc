# VirtualList Virtualni popis

U kombinaciji s `Scroll`-om prikazuje duge popise isključivo unutar vidljivog područja, uz podršku za prijelom retka i mrežne retke jednake visine. Demonstracija obuhvaća deset tisuća zapisa.

`VirtualList(view, list, estimate, render, grid = false)` vraća `{ init, reveal, unmount }`.

- `view` prima `scrollView(inner)`, a `list` je element koji sadrži opcije, obično upravo `inner`.
- `estimate` je procijenjena visina svakog retka u pikselima, bez razmaka mreže. Za višestupčanu mrežu proslijedite `grid = true`.
- `render(start, end)` sinkronizirano ažurira izravne potomke; raspon uključuje početnu, ali ne i krajnju vrijednost. Pri kliku lokalni indeks treba povećati za `start`.
- `init(count)` resetira položaj nakon promjene podataka. Ako je broj stavki najviše 32, sve se izravno prikazuju.
- `reveal(index, block)` pomiče prikaz do zadane stavke; zadano pomicanje obuhvaća samo nužnu udaljenost, a može se proslijediti i `'center'` za centriranje.
- `unmount()` uklanja slušatelje i vraća stil placeholdera; potomke popisa upravlja pozivatelj.
