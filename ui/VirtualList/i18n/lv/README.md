# VirtualList virtuālais saraksts

Kopā ar `Scroll` renderē garu sarakstu redzamajā diapazonā; atbalsta rindu pārnesi un vienāda augstuma režģa rindas. Demonstrācijā ir desmit tūkstoši ierakstu.

`VirtualList(view, list, estimate, render, grid = false)` atgriež `{ init, reveal, unmount }`.

- `view` saņem `scrollView(inner)`; `list` ir elements, kurā atrodas opcijas — parasti tas ir `inner`.
- `estimate` ir aplēstais rindas augstums pikseļos, neiekļaujot režģa starpattālumus. Vairāku kolonnu režģim norādiet `grid = true`.
- `render(start, end)` sinhroni atjaunina tiešos bērnelementus; diapazons ietver sākumpunktu, bet neietver beidzumpunktu. Noklikšķinot, lokālais numurs jāpieskaita ar `start`.
- `init(count)` pēc datu izmaiņām atiestata pozīciju. Ja ir ne vairāk kā 32 elementi, tie tiek renderēti pilnībā.
- `reveal(index, block)` pārvieto skatu uz norādīto elementu; pēc noklusējuma tiek pārvietots tikai nepieciešamais attālums, bet var norādīt arī `'center'`, lai elementu izvietotu centrā.
- `unmount()` atceļ klausīšanos un atjauno aizstājējzīmju stilus; saraksta bērnelementus pārvalda izsaukējs.
